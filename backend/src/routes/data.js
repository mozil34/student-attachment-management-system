import { Router } from "express";
import { body, validationResult } from "express-validator";
import { pool } from "../db.js";
import { authenticate, allowRoles } from "../middleware/auth.js";
const router = Router();
router.use(authenticate);
const failValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res
      .status(400)
      .json({
        message: "Please check the submitted fields.",
        errors: errors.array(),
      });
  next();
};

router.get("/dashboard", async (req, res, next) => {
  try {
    const role = req.user.role,
      id = req.user.id;
    const [[students]] = await pool.query(
      "SELECT COUNT(*) AS total FROM users WHERE role='student'",
    );
    const [[organizations]] = await pool.query(
      "SELECT COUNT(*) AS total FROM organizations",
    );
    const [[opportunities]] = await pool.query(
      "SELECT COUNT(*) AS total FROM opportunities WHERE status='open'",
    );
    const [[applications]] =
      role === "student"
        ? await pool.execute(
            "SELECT COUNT(*) AS total FROM applications WHERE student_id=?",
            [id],
          )
        : await pool.query(
            "SELECT COUNT(*) AS total FROM applications WHERE status='pending'",
          );
    const [[placements]] =
      role === "student"
        ? await pool.execute(
            "SELECT COUNT(*) AS total FROM placements WHERE student_id=? AND status='active'",
            [id],
          )
        : await pool.query(
            "SELECT COUNT(*) AS total FROM placements WHERE status='active'",
          );
    res.json({
      students: students.total,
      organizations: organizations.total,
      open_opportunities: opportunities.total,
      applications: applications.total,
      active_placements: placements.total,
      role,
    });
  } catch (e) {
    next(e);
  }
});
router.get(
  "/users",
  allowRoles("admin", "coordinator", "supervisor"),
  async (req, res, next) => {
    try {
      const [rows] = await pool.query(
        "SELECT id,full_name,email,role,phone,student_number,course,created_at FROM users ORDER BY full_name",
      );
      res.json(rows);
    } catch (e) {
      next(e);
    }
  },
);
router.post(
  "/users",
  allowRoles("admin"),
  [
    body("full_name").trim().notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 8 }),
    body("role").isIn([
      "admin",
      "student",
      "coordinator",
      "supervisor",
      "industry_supervisor",
    ]),
  ],
  failValidation,
  async (req, res, next) => {
    try {
      const bcrypt = (await import("bcryptjs")).default;
      const {
        full_name,
        email,
        password,
        role,
        phone,
        student_number,
        course,
      } = req.body;
      const hash = await bcrypt.hash(password, 12);
      const [r] = await pool.execute(
        "INSERT INTO users(full_name,email,password_hash,role,phone,student_number,course) VALUES(?,?,?,?,?,?,?)",
        [
          full_name,
          email,
          hash,
          role,
          phone || null,
          student_number || null,
          course || null,
        ],
      );
      res.status(201).json({ id: r.insertId, message: "User created." });
    } catch (e) {
      if (e.code === "ER_DUP_ENTRY")
        return res
          .status(409)
          .json({ message: "Email or student number already exists." });
      next(e);
    }
  },
);

router.get("/organizations", async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM organizations ORDER BY name",
    );
    res.json(rows);
  } catch (e) {
    next(e);
  }
});
router.post(
  "/organizations",
  allowRoles("admin", "coordinator"),
  [body("name").trim().notEmpty().isLength({ max: 180 })],
  failValidation,
  async (req, res, next) => {
    try {
      const { name, address, contact_person, email, phone } = req.body;
      const [r] = await pool.execute(
        "INSERT INTO organizations(name,address,contact_person,email,phone) VALUES(?,?,?,?,?)",
        [
          name,
          address || null,
          contact_person || null,
          email || null,
          phone || null,
        ],
      );
      res
        .status(201)
        .json({ id: r.insertId, message: "Organization created." });
    } catch (e) {
      next(e);
    }
  },
);
router.delete(
  "/organizations/:id",
  allowRoles("admin"),
  async (req, res, next) => {
    try {
      await pool.execute("DELETE FROM organizations WHERE id=?", [
        req.params.id,
      ]);
      res.json({
        message:
          "Organization deleted if it was not linked to existing records.",
      });
    } catch (e) {
      if (e.code === "ER_ROW_IS_REFERENCED_2")
        return res
          .status(409)
          .json({
            message:
              "This organization has linked records and cannot be deleted.",
          });
      next(e);
    }
  },
);

router.get("/opportunities", async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT o.*,g.name AS organization_name FROM opportunities o JOIN organizations g ON g.id=o.organization_id ORDER BY o.created_at DESC`,
    );
    res.json(rows);
  } catch (e) {
    next(e);
  }
});
router.post(
  "/opportunities",
  allowRoles("admin", "coordinator"),
  [
    body("title").trim().notEmpty(),
    body("organization_id").isInt({ min: 1 }),
    body("slots").optional().isInt({ min: 1 }),
  ],
  failValidation,
  async (req, res, next) => {
    try {
      const {
        organization_id,
        title,
        description,
        field_of_study,
        slots,
        deadline,
        status,
      } = req.body;
      const [r] = await pool.execute(
        "INSERT INTO opportunities(organization_id,title,description,field_of_study,slots,deadline,status,created_by) VALUES(?,?,?,?,?,?,?,?)",
        [
          organization_id,
          title,
          description || null,
          field_of_study || null,
          Number(slots || 1),
          deadline || null,
          status === "closed" ? "closed" : "open",
          req.user.id,
        ],
      );
      res.status(201).json({ id: r.insertId, message: "Opportunity created." });
    } catch (e) {
      next(e);
    }
  },
);
router.patch(
  "/opportunities/:id/status",
  allowRoles("admin", "coordinator"),
  async (req, res, next) => {
    try {
      if (!["open", "closed"].includes(req.body.status))
        return res
          .status(400)
          .json({ message: "Status must be open or closed." });
      await pool.execute("UPDATE opportunities SET status=? WHERE id=?", [
        req.body.status,
        req.params.id,
      ]);
      res.json({ message: "Opportunity updated." });
    } catch (e) {
      next(e);
    }
  },
);

router.get("/applications", async (req, res, next) => {
  try {
    let sql = `SELECT a.*,u.full_name AS student_name,u.student_number,o.title AS opportunity_title,g.name AS organization_name FROM applications a JOIN users u ON u.id=a.student_id JOIN opportunities o ON o.id=a.opportunity_id JOIN organizations g ON g.id=o.organization_id`;
    let params = [];
    if (req.user.role === "student") {
      sql += " WHERE a.student_id=?";
      params.push(req.user.id);
    }
    sql += " ORDER BY a.applied_at DESC";
    const [rows] = await pool.execute(sql, params);
    res.json(rows);
  } catch (e) {
    next(e);
  }
});
router.post(
  "/applications",
  allowRoles("student"),
  [body("opportunity_id").isInt({ min: 1 })],
  failValidation,
  async (req, res, next) => {
    try {
      const { opportunity_id, cover_note } = req.body;
      const [op] = await pool.execute(
        "SELECT id FROM opportunities WHERE id=? AND status='open' AND (deadline IS NULL OR deadline>=CURDATE())",
        [opportunity_id],
      );
      if (!op.length)
        return res
          .status(404)
          .json({ message: "This opportunity is not open for applications." });
      const [r] = await pool.execute(
        "INSERT INTO applications(student_id,opportunity_id,cover_note) VALUES(?,?,?)",
        [req.user.id, opportunity_id, cover_note || null],
      );
      res
        .status(201)
        .json({ id: r.insertId, message: "Application submitted." });
    } catch (e) {
      if (e.code === "ER_DUP_ENTRY")
        return res
          .status(409)
          .json({ message: "You have already applied for this opportunity." });
      next(e);
    }
  },
);
router.patch(
  "/applications/:id/status",
  allowRoles("admin", "coordinator"),
  async (req, res, next) => {
    const conn = await pool.getConnection();
    try {
      const {
        status,
        academic_supervisor_id,
        start_date,
        end_date,
        industry_supervisor_name,
      } = req.body;
      if (!["shortlisted", "accepted", "rejected", "pending"].includes(status))
        return res.status(400).json({ message: "Invalid application status." });
      await conn.beginTransaction();
      const [apps] = await conn.execute(
        "SELECT * FROM applications WHERE id=? FOR UPDATE",
        [req.params.id],
      );
      if (!apps.length) {
        await conn.rollback();
        return res.status(404).json({ message: "Application not found." });
      }
      const a = apps[0];
      await conn.execute("UPDATE applications SET status=? WHERE id=?", [
        status,
        a.id,
      ]);
      if (status === "accepted") {
        await conn.execute(
          `INSERT INTO placements(application_id,student_id,organization_id,academic_supervisor_id,industry_supervisor_name,start_date,end_date) SELECT ?,?,?,?, ?, ?, ? WHERE NOT EXISTS(SELECT 1 FROM placements WHERE application_id=?)`,
          [
            a.id,
            a.student_id,
            (
              await conn.execute(
                "SELECT organization_id FROM opportunities WHERE id=?",
                [a.opportunity_id],
              )
            )[0][0].organization_id,
            academic_supervisor_id || null,
            industry_supervisor_name || null,
            start_date || null,
            end_date || null,
            a.id,
          ],
        );
      }
      await conn.commit();
      res.json({ message: `Application marked ${status}.` });
    } catch (e) {
      await conn.rollback();
      next(e);
    } finally {
      conn.release();
    }
  },
);

router.get("/placements", async (req, res, next) => {
  try {
    let sql = `SELECT p.*,u.full_name AS student_name,u.student_number,u.email AS student_email,g.name AS organization_name,s.full_name AS academic_supervisor FROM placements p JOIN users u ON u.id=p.student_id JOIN organizations g ON g.id=p.organization_id LEFT JOIN users s ON s.id=p.academic_supervisor_id`;
    let params = [];
    if (req.user.role === "student") {
      sql += " WHERE p.student_id=?";
      params.push(req.user.id);
    } else if (req.user.role === "supervisor") {
      sql += " WHERE p.academic_supervisor_id=?";
      params.push(req.user.id);
    }
    sql += " ORDER BY p.created_at DESC";
    const [rows] = await pool.execute(sql, params);
    res.json(rows);
  } catch (e) {
    next(e);
  }
});
router.patch(
  "/placements/:id/assign-supervisor",
  allowRoles("admin", "coordinator"),
  async (req, res, next) => {
    try {
      const sid = req.body.academic_supervisor_id || null;
      if (sid) {
        const [u] = await pool.execute(
          "SELECT id FROM users WHERE id=? AND role='supervisor'",
          [sid],
        );
        if (!u.length)
          return res
            .status(400)
            .json({ message: "Select a valid academic supervisor." });
      }
      await pool.execute(
        "UPDATE placements SET academic_supervisor_id=? WHERE id=?",
        [sid, req.params.id],
      );
      res.json({ message: "Supervisor assignment updated." });
    } catch (e) {
      next(e);
    }
  },
);

router.get("/progress", async (req, res, next) => {
  try {
    let sql = `SELECT r.*,u.full_name AS student_name,p.id AS placement_number,g.name AS organization_name FROM progress_reports r JOIN placements p ON p.id=r.placement_id JOIN users u ON u.id=r.student_id JOIN organizations g ON g.id=p.organization_id`;
    let params = [];
    if (req.user.role === "student") {
      sql += " WHERE r.student_id=?";
      params.push(req.user.id);
    } else if (req.user.role === "supervisor") {
      sql +=
        " JOIN placements ps ON ps.id=r.placement_id WHERE ps.academic_supervisor_id=?";
      params.push(req.user.id);
    }
    sql += " ORDER BY r.submitted_at DESC";
    const [rows] = await pool.execute(sql, params);
    res.json(rows);
  } catch (e) {
    next(e);
  }
});
router.post(
  "/progress",
  allowRoles("student"),
  [
    body("placement_id").isInt({ min: 1 }),
    body("week_number").isInt({ min: 1, max: 52 }),
    body("activities").trim().notEmpty(),
  ],
  failValidation,
  async (req, res, next) => {
    try {
      const {
        placement_id,
        week_number,
        activities,
        skills_learned,
        challenges,
      } = req.body;
      const [p] = await pool.execute(
        "SELECT id FROM placements WHERE id=? AND student_id=? AND status='active'",
        [placement_id, req.user.id],
      );
      if (!p.length)
        return res
          .status(403)
          .json({
            message:
              "You can only submit reports for your own active placement.",
          });
      const [r] = await pool.execute(
        "INSERT INTO progress_reports(placement_id,student_id,week_number,activities,skills_learned,challenges) VALUES(?,?,?,?,?,?)",
        [
          placement_id,
          req.user.id,
          week_number,
          activities,
          skills_learned || null,
          challenges || null,
        ],
      );
      res
        .status(201)
        .json({ id: r.insertId, message: "Progress report submitted." });
    } catch (e) {
      if (e.code === "ER_DUP_ENTRY")
        return res
          .status(409)
          .json({
            message: "A report for this placement and week already exists.",
          });
      next(e);
    }
  },
);
router.post(
  "/progress/:id/feedback",
  allowRoles("admin", "coordinator", "supervisor", "industry_supervisor"),
  [
    body("comments").trim().notEmpty(),
    body("rating").optional().isInt({ min: 1, max: 5 }),
  ],
  failValidation,
  async (req, res, next) => {
    try {
      const { comments, rating } = req.body;
      const [r] = await pool.execute(
        "INSERT INTO supervision_feedback(progress_report_id,supervisor_id,comments,rating) VALUES(?,?,?,?)",
        [req.params.id, req.user.id, comments, rating || null],
      );
      await pool.execute(
        "UPDATE progress_reports SET status='reviewed' WHERE id=?",
        [req.params.id],
      );
      res.status(201).json({ id: r.insertId, message: "Feedback submitted." });
    } catch (e) {
      if (e.code === "ER_NO_REFERENCED_ROW_2")
        return res.status(404).json({ message: "Progress report not found." });
      next(e);
    }
  },
);
router.get("/feedback", async (req, res, next) => {
  try {
    let sql = `SELECT f.*,r.week_number,r.student_id,u.full_name AS supervisor_name FROM supervision_feedback f JOIN progress_reports r ON r.id=f.progress_report_id JOIN users u ON u.id=f.supervisor_id`;
    let params = [];
    if (req.user.role === "student") {
      sql += " WHERE r.student_id=?";
      params.push(req.user.id);
    } else if (req.user.role === "supervisor") {
      sql += " WHERE f.supervisor_id=?";
      params.push(req.user.id);
    }
    sql += " ORDER BY f.created_at DESC";
    const [rows] = await pool.execute(sql, params);
    res.json(rows);
  } catch (e) {
    next(e);
  }
});
export default router;
