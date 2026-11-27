import React from "react";
import ResetPassword from "./pages/ResetPassword.jsx";
import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "./services/api.js";
import AuthPage from "./components/AuthPage.jsx";
import Sidebar, { NAV_ITEMS_FOR_HEADER } from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import Notice from "./components/Notice.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Opportunities from "./pages/Opportunities.jsx";
import Applications from "./pages/Applications.jsx";
import Placements from "./pages/Placements.jsx";
import ProgressReports from "./pages/ProgressReports.jsx";
import Organizations from "./pages/Organizations.jsx";
import Users from "./pages/Users.jsx";
import LandingPage from "./pages/LandingPage.jsx";

const EMPTY_ORGANIZATION = {
  name: "",
  address: "",
  contact_person: "",
  email: "",
  phone: "",
};
const EMPTY_OPPORTUNITY = {
  organization_id: "",
  title: "",
  description: "",
  field_of_study: "",
  slots: 1,
  deadline: "",
};
const EMPTY_PROGRESS = {
  placement_id: "",
  week_number: 1,
  activities: "",
  skills_learned: "",
  challenges: "",
};
const PRIVILEGED_ROLES = ["admin", "coordinator", "supervisor"];

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });
  const [page, setPage] = useState("dashboard");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [dashboard, setDashboard] = useState(null);
  const [organizations, setOrganizations] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [applications, setApplications] = useState([]);
  const [placements, setPlacements] = useState([]);
  const [progress, setProgress] = useState([]);
  const [users, setUsers] = useState([]);
  const [orgForm, setOrgForm] = useState(EMPTY_ORGANIZATION);
  const [oppForm, setOppForm] = useState(EMPTY_OPPORTUNITY);
  const [progressForm, setProgressForm] = useState(EMPTY_PROGRESS);
  const [showLogin, setShowLogin] = useState(false);

  const api = useCallback(
    (path, options = {}) => apiRequest(path, options, token),
    [token],
  );
  const load = useCallback(async () => {
    if (!token || !user) return;
    try {
      const [d, o, op, a, p, pr] = await Promise.all([
        api("/dashboard"),
        api("/organizations"),
        api("/opportunities"),
        api("/applications"),
        api("/placements"),
        api("/progress"),
      ]);
      setDashboard(d);
      setOrganizations(o);
      setOpportunities(op);
      setApplications(a);
      setPlacements(p);
      setProgress(pr);
      if (PRIVILEGED_ROLES.includes(user.role)) setUsers(await api("/users"));
    } catch (error) {
      setMessage(error.message);
    }
  }, [api, token, user]);
  useEffect(() => {
    load();
  }, [load]);

  async function handleLogin(event, loginForm) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const result = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify(loginForm),
      });
      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));
      setToken(result.token);
      setUser(result.user);
      setPage("dashboard");
      setMessage("Welcome back.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }
  async function handleRegister(event, registerForm) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await api("/auth/register", {
        method: "POST",
        body: JSON.stringify(registerForm),
      });
      setMessage("Account created. Please log in.");
      return true;
    } catch (error) {
      setMessage(error.message);
      return false;
    } finally {
      setBusy(false);
    }
  }
  async function handleForgotPassword(email) {
  try {
    setBusy(true);
    setMessage("");

    const result = await api("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    });

    setMessage(result.message || "If the account exists, password reset instructions will be provided.");
    return result;
  } catch (error) {
    setMessage(error.message || "Unable to request a password reset.");
    return null;
  } finally {
    setBusy(false);
  }
}
  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken("");
    setUser(null);
    setDashboard(null);
    setOrganizations([]);
    setOpportunities([]);
    setApplications([]);
    setPlacements([]);
    setProgress([]);
    setUsers([]);
    setPage("dashboard");
    setMessage("You have logged out.");
  }
  async function submitForm(event, path, form, reset) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const result = await api(path, {
        method: "POST",
        body: JSON.stringify(form),
      });
      setMessage(result.message || "Saved successfully.");
      reset();
      await load();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }
 
async function applyForOpportunity(id) {
  try {
    setBusy(true);

    const result = await api("/applications", {
      method: "POST",
      body: JSON.stringify({ opportunity_id: id }),
    });

    setMessage(result.message || "Application submitted successfully.");

    await load();
  } catch (error) {
    setMessage(error.message || "Failed to submit application.");
  } finally {
    setBusy(false);
  }
}
  async function updateApplication(id, status) {
    let start_date = null,
      end_date = null,
      academic_supervisor_id = null;
    if (status === "accepted") {
      start_date =
        window.prompt("Placement start date (YYYY-MM-DD), or leave blank:") ||
        null;
      end_date =
        window.prompt("Placement end date (YYYY-MM-DD), or leave blank:") ||
        null;
      academic_supervisor_id =
        window.prompt("Academic supervisor user ID (optional):") || null;
    }
    try {
      const result = await api(`/applications/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({
          status,
          start_date,
          end_date,
          academic_supervisor_id,
        }),
      });
      setMessage(result.message);
      await load();
    } catch (error) {
      setMessage(error.message);
    }
  }
  async function addFeedback(id) {
    const comments = window.prompt("Enter supervision feedback:");
    if (!comments) return;
    const rating = window.prompt("Rating from 1 to 5 (optional):");
    try {
      const result = await api(`/progress/${id}/feedback`, {
        method: "POST",
        body: JSON.stringify({
          comments,
          rating: rating ? Number(rating) : undefined,
        }),
      });
      setMessage(result.message);
      await load();
    } catch (error) {
      setMessage(error.message);
    }
  }

 
if (window.location.pathname === "/reset-password") {
  return <ResetPassword />;
}

if (!token || !user) {
  if (!showLogin) {
    return <LandingPage onLogin={() => setShowLogin(true)} />;
  }

  return (
    <AuthPage
      message={message}
      busy={busy}
      onLogin={handleLogin}
      onRegister={handleRegister}
      onForgotPassword={handleForgotPassword}
      onBackToHome={() => setShowLogin(false)}
    />
  );
}

  const title = NAV_ITEMS_FOR_HEADER.find(([id]) => id === page)?.[1] || "Users";
  let pageContent;
  switch (page) {
    case "dashboard":
      pageContent = (
        <Dashboard
          user={user}
          dashboard={dashboard}
          opportunities={opportunities}
          onNavigate={setPage}
          onApply={applyForOpportunity}
        />
      );
      break;
    case "opportunities":
      pageContent = (
        <Opportunities
          user={user}
          opportunities={opportunities}
          organizations={organizations}
          oppForm={oppForm}
          setOppForm={setOppForm}
          busy={busy}
          onSubmitForm={submitForm}
          onApply={applyForOpportunity}
        />
      );
      break;
    case "applications":
      pageContent = (
        <Applications
          user={user}
          applications={applications}
          onUpdateApplication={updateApplication}
        />
      );
      break;
    case "placements":
      pageContent = <Placements placements={placements} />;
      break;
    case "progress":
      pageContent = (
        <ProgressReports
          user={user}
          progress={progress}
          placements={placements}
          progressForm={progressForm}
          setProgressForm={setProgressForm}
          busy={busy}
          onSubmitForm={submitForm}
          onFeedback={addFeedback}
        />
      );
      break;
    case "organizations":
      pageContent = (
        <Organizations
          user={user}
          organizations={organizations}
          orgForm={orgForm}
          setOrgForm={setOrgForm}
          busy={busy}
          onSubmitForm={submitForm}
        />
      );
      break;
    case "users":
      pageContent = <Users users={users} />;
      break;
    default:
      pageContent = (
        <Dashboard
          user={user}
          dashboard={dashboard}
          opportunities={opportunities}
          onNavigate={setPage}
          onApply={applyForOpportunity}
        />
      );
  }
  return (
    <div className="layout">
      <Sidebar user={user} page={page} onNavigate={setPage} onLogout={logout} />
      <main className="main">
        <Topbar title={title} user={user} />
        <Notice message={message} onClose={() => setMessage("")} />
        {pageContent}
        <footer>
          <span>
            KCA University · Student Industrial Attachment Management System
          </span>
          <span>Diploma IT project prototype</span>
        </footer>
      </main>
    </div>
  );
}
