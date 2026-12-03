import { useEffect, useState } from "react";
import {
  Navigate,
  NavLink,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
import { api } from "./api";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  ClipboardCheck,
  Wallet,
  BookOpen,
  BrainCircuit,
  Megaphone,
  LogOut,
  Menu,
  X,
  School,
  CalendarDays,
  FileText,
  Settings,
  Sparkles,
  UserRound,
  Eye,
  EyeOff,
  LogIn,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

const navItems = [
  {
    label: "Overview",
    path: "/",
    icon: LayoutDashboard,
    roles: ["admin", "teacher", "student", "parent"],
  },
  {
    label: "Students",
    path: "/students",
    icon: Users,
    roles: ["admin", "teacher", "parent"],
  },
  {
    label: "Attendance",
    path: "/attendance",
    icon: ClipboardCheck,
    roles: ["admin", "teacher", "student", "parent"],
  },
  {
    label: "Fees",
    path: "/fees",
    icon: Wallet,
    roles: ["admin", "parent", "student"],
  },
  {
    label: "Academics",
    path: "/academics",
    icon: BookOpen,
    roles: ["admin", "teacher", "student"],
  },
  {
    label: "Announcements",
    path: "/announcements",
    icon: Megaphone,
    roles: ["admin", "teacher", "student", "parent"],
  },
  {
    label: "AI Assistant",
    path: "/ai",
    icon: BrainCircuit,
    roles: ["admin", "teacher", "student", "parent"],
  },
  {
    label: "Reports",
    path: "/reports",
    icon: FileText,
    roles: ["admin", "teacher"],
  },
  {
    label: "Timetable",
    path: "/timetable",
    icon: CalendarDays,
    roles: ["admin", "teacher", "student", "parent"],
  },
  { label: "Settings", path: "/settings", icon: Settings, roles: ["admin"] },
];

function Login({ onLogin }) {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const d = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      localStorage.setItem("school_token", d.token);
      onLogin(d.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-shell">
      <div className="login-visual">
        <div className="login-visual-glow one" />
        <div className="login-visual-glow two" />
        <div className="login-visual-inner">
          <div className="visual-brand">
            <div className="brand-mark small">
              <School size={20} />
            </div>
            <div>
              <b>EduSphere</b>
              <span>School Management ERP</span>
            </div>
          </div>

          <p className="visual-eyebrow">NEXT-GEN CAMPUS WORKSPACE</p>
          <h2>Manage Your School Smarter With EduSphere</h2>
          <p className="visual-copy">
            Streamline admissions, attendance, fee collection, timetables,
            examinations, and Gemini-powered academic assistance in one unified
            portal.
          </p>

          <div className="visual-highlights">
            <div className="visual-chip">
              <ShieldCheck size={16} />
              <span>Role-Based Access (Admin, Teacher, Student, Parent)</span>
            </div>
            <div className="visual-chip">
              <Sparkles size={16} />
              <span>AI Teaching &amp; Learning Assistant</span>
            </div>
          </div>
        </div>
      </div>

      <div className="login-pane">
        <div className="login-card">
          <p className="eyebrow">EDUSPHERE SCHOOL ERP</p>
          <h1>Welcome back</h1>
          <p className="muted">Please sign in to access your workspace.</p>

          <form onSubmit={submit} className="login-form">
            <div className="field-group">
              <label htmlFor="login-email">Email address</label>
              <div className="input-box">
                <UserRound size={18} className="field-icon" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="login-password">Password</label>
              <div className="input-box">
                <Lock size={18} className="field-icon" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="has-toggle"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button className="primary full login-submit" disabled={busy}>
              <LogIn size={18} />
              <span>{busy ? "Signing in…" : "Sign in to portal"}</span>
            </button>
          </form>

          {error && <p className="error">{error}</p>}

          <p className="muted login-footer-note">
            Don&apos;t have an account? Contact your school administrator.
          </p>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null),
    [loading, setLoading] = useState(true),
    [mobile, setMobile] = useState(false),
    [toast, setToast] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    api("/auth/me")
      .then((d) => setUser(d.user))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);
  async function logout() {
    try {
      await api("/auth/logout", { method: "POST" });
    } catch {}
    localStorage.removeItem("school_token");
    setUser(null);
    navigate("/");
  }
  if (loading) return <div className="loading">Loading EduSphere…</div>;
  if (!user) return <Login onLogin={setUser} />;
  const allowed = navItems.filter((n) => n.roles.includes(user.role));
  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobile ? "open" : ""}`}>
        <div className="side-brand">
          <div className="brand-mark small">
            <School size={20} />
          </div>
          <div>
            <b>EduSphere</b>
            <small>School management</small>
          </div>
          <button className="mobile-close" onClick={() => setMobile(false)}>
            <X />
          </button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>
          {allowed.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setMobile(false)}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="user-mini">
            <div className="avatar">{user.name?.[0]}</div>
            <div>
              <b>{user.name}</b>
              <small>{user.role}</small>
            </div>
          </div>
          <button className="logout" onClick={logout}>
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button className="menu-toggle" onClick={() => setMobile(!mobile)}>
            <Menu />
          </button>
          <div>
            <span className="muted small-text">School workspace</span>
            <b className="top-title">
              {" "}
              / {user.role[0].toUpperCase() + user.role.slice(1)} portal
            </b>
          </div>
          <div className="top-right">
            <span className="online-dot"></span>
            <span className="muted small-text">Local environment</span>
            <div className="avatar">{user.name?.[0]}</div>
          </div>
        </header>
        <div className="page-wrap">
          <Routes>
            <Route path="/" element={<Dashboard user={user} />} />
            <Route path="/students" element={<Students user={user} />} />
            <Route
              path="/attendance"
              element={<Records type="attendance" title="Attendance" />}
            />
            <Route
              path="/fees"
              element={<Records type="fee" title="Fee management" />}
            />
            <Route path="/academics" element={<Academics user={user} />} />
            <Route
              path="/announcements"
              element={<Records type="announcement" title="Announcements" />}
            />
            <Route path="/ai" element={<AI user={user} />} />
            <Route path="/reports" element={<Reports />} />
            <Route
              path="/timetable"
              element={<Records type="timetable" title="Class timetable" />}
            />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="page-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="muted">{description}</p>
      </div>
      {action}
    </div>
  );
}
function Dashboard({ user }) {
  const [data, setData] = useState(null),
    [error, setError] = useState("");
  useEffect(() => {
    api("/dashboard")
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);
  const stats = [
    ["Enrolled students", data?.students ?? "—", Users, "#eef2ff"],
    ["Teaching staff", data?.teachers ?? "—", GraduationCap, "#ecfdf5"],
    ["Parents connected", data?.parents ?? "—", Users, "#fff7ed"],
    [
      "Fee collection",
      data ? `Rs ${Number(data.feeCollection).toLocaleString()}` : "—",
      Wallet,
      "#fdf2f8",
    ],
  ];
  return (
    <>
      <PageHeading
        eyebrow="OVERVIEW"
        title={`Good day, ${user.name.split(" ")[0]}`}
        description="Here’s what’s happening across your school today."
        action={
          <span className="date-pill">
            <CalendarDays size={15} /> Academic session 2026–27
          </span>
        }
      />
      {error && <p className="error">{error}</p>}
      <div className="stats-grid">
        {stats.map(([label, value, Icon, bg]) => (
          <div className="stat-card" key={label}>
            <div className="stat-icon" style={{ background: bg }}>
              <Icon size={20} />
            </div>
            <p>{label}</p>
            <h2>{value}</h2>
            <small className="muted">Current records</small>
          </div>
        ))}
      </div>
      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <div className="panel-head">
            <div>
              <h3>Attendance overview</h3>
              <p className="muted">Illustrative weekly trend</p>
            </div>
            <span className="tag">This week</span>
          </div>
          <Bar
            data={{
              labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
              datasets: [
                {
                  label: "Present",
                  data: [82, 91, 86, 94, 88, 76],
                  backgroundColor: "#6366f1",
                  borderRadius: 7,
                },
                {
                  label: "Absent",
                  data: [18, 9, 14, 6, 12, 24],
                  backgroundColor: "#e2e8f0",
                  borderRadius: 7,
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: { legend: { position: "bottom" } },
              scales: {
                x: { stacked: true, grid: { display: false } },
                y: { stacked: true, beginAtZero: true, max: 100 },
              },
            }}
          />
        </section>
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>School snapshot</h3>
              <p className="muted">Current active student count</p>
            </div>
          </div>
          <div className="donut-wrap">
            <Doughnut
              data={{
                labels: ["Present today", "Other"],
                datasets: [
                  {
                    data: [
                      data?.presentAttendance || 1,
                      Math.max(
                        (data?.students || 100) -
                          (data?.presentAttendance || 1),
                        1,
                      ),
                    ],
                    backgroundColor: ["#6366f1", "#e2e8f0"],
                    borderWidth: 0,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                cutout: "76%",
                plugins: { legend: { position: "bottom" } },
              }}
            />
            <div className="donut-center">
              <b>{data?.presentAttendance ?? "—"}</b>
              <small>Present</small>
            </div>
          </div>
        </section>
      </div>
      <section className="panel announcement-panel">
        <div className="panel-head">
          <div>
            <h3>Latest announcements</h3>
            <p className="muted">Updates from school administration</p>
          </div>
          <Megaphone size={19} />
        </div>
        {data?.announcements?.length ? (
          data.announcements.map((a) => (
            <div className="announcement" key={a._id}>
              <div className="announcement-icon">
                <Megaphone size={17} />
              </div>
              <div>
                <b>{a.title}</b>
                <p className="muted">
                  {a.description || "School announcement"}
                </p>
              </div>
              <small className="muted">
                {new Date(a.createdAt).toLocaleDateString()}
              </small>
            </div>
          ))
        ) : (
          <Empty text="No announcements yet. Add the first update from Announcements." />
        )}
      </section>
    </>
  );
}
function Empty({ text }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <FileText />
      </div>
      <p>{text}</p>
    </div>
  );
}
function Students({ user }) {
  const [rows, setRows] = useState([]),
    [error, setError] = useState(""),
    [form, setForm] = useState({
      admissionNo: "",
      name: "",
      className: "Grade 8",
      section: "A",
    });
  const [show, setShow] = useState(false);
  async function load() {
    try {
      setRows(await api("/students"));
    } catch (e) {
      setError(e.message);
    }
  }
  useEffect(() => {
    load();
  }, []);
  async function save(e) {
    e.preventDefault();
    try {
      await api("/students", { method: "POST", body: JSON.stringify(form) });
      setShow(false);
      setForm({
        admissionNo: "",
        name: "",
        className: "Grade 8",
        section: "A",
      });
      load();
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <>
      <PageHeading
        eyebrow="PEOPLE"
        title="Students"
        description="Student directory, admissions and class assignments."
        action={
          user.role === "admin" && (
            <button className="primary" onClick={() => setShow(!show)}>
              + Add student
            </button>
          )
        }
      />
      {error && <p className="error">{error}</p>}
      {show && (
        <form className="panel inline-form" onSubmit={save}>
          <input
            placeholder="Admission number"
            value={form.admissionNo}
            onChange={(e) => setForm({ ...form, admissionNo: e.target.value })}
            required
          />
          <input
            placeholder="Student full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            placeholder="Class"
            value={form.className}
            onChange={(e) => setForm({ ...form, className: e.target.value })}
            required
          />
          <input
            placeholder="Section"
            value={form.section}
            onChange={(e) => setForm({ ...form, section: e.target.value })}
          />
          <button className="primary">Save student</button>
        </form>
      )}
      <section className="panel table-panel">
        <div className="panel-head">
          <div>
            <h3>Student directory</h3>
            <p className="muted">{rows.length} records found</p>
          </div>
        </div>
        {rows.length ? (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Admission no.</th>
                  <th>Student</th>
                  <th>Class</th>
                  <th>Section</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((s) => (
                  <tr key={s._id}>
                    <td>{s.admissionNo}</td>
                    <td>
                      <b>{s.name}</b>
                    </td>
                    <td>{s.className}</td>
                    <td>{s.section}</td>
                    <td>
                      <span className="status">{s.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty text="No student records yet. Use Add student to create your first record." />
        )}
      </section>
    </>
  );
}
function Records({ type, title }) {
  const [rows, setRows] = useState([]),
    [error, setError] = useState(""),
    [show, setShow] = useState(false),
    [form, setForm] = useState({
      title: "",
      description: "",
      amount: "",
      status: type === "attendance" ? "present" : "pending",
    });
  async function load() {
    try {
      setRows(await api(`/records?type=${type}`));
    } catch (e) {
      setError(e.message);
    }
  }
  useEffect(() => {
    load();
  }, [type]);
  async function save(e) {
    e.preventDefault();
    try {
      await api("/records", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          type,
          amount: form.amount ? Number(form.amount) : undefined,
          date: new Date(),
        }),
      });
      setShow(false);
      setForm({ title: "", description: "", amount: "", status: "pending" });
      load();
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <>
      <PageHeading
        eyebrow="SCHOOL OPERATIONS"
        title={title}
        description={`Review and manage ${title.toLowerCase()} records.`}
        action={
          <button className="primary" onClick={() => setShow(!show)}>
            + Add record
          </button>
        }
      />
      {error && <p className="error">{error}</p>}
      {show && (
        <form className="panel inline-form" onSubmit={save}>
          <input
            placeholder="Record title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            placeholder="Description / notes"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          {type === "fee" && (
            <input
              type="number"
              placeholder="Amount (Rs)"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />
          )}
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            {(type === "attendance"
              ? ["present", "absent", "late"]
              : type === "fee"
                ? ["paid", "pending", "overdue"]
                : ["published", "draft"]
            ).map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <button className="primary">Save record</button>
        </form>
      )}
      <section className="panel table-panel">
        <div className="panel-head">
          <div>
            <h3>Recent records</h3>
            <p className="muted">{rows.length} records</p>
          </div>
        </div>
        {rows.length ? (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Student</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r._id}>
                    <td>
                      <b>{r.title}</b>
                      <div className="muted">{r.description}</div>
                    </td>
                    <td>{r.student?.name || "—"}</td>
                    <td>
                      {r.date ? new Date(r.date).toLocaleDateString() : "—"}
                    </td>
                    <td>
                      <span className="status">{r.status || "—"}</span>
                    </td>
                    <td>
                      {r.amount ? `Rs ${r.amount.toLocaleString()}` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty text="No records found yet. Add a record to get started." />
        )}
      </section>
    </>
  );
}
function Academics({ user }) {
  return (
    <>
      <PageHeading
        eyebrow="LEARNING"
        title="Academic centre"
        description="A central place for teaching, learning and assessment workflows."
      />
      <div className="feature-grid">
        {[
          [
            "Classes & subjects",
            "Organize class groups, sections and subject allocations",
            School,
          ],
          [
            "Assignments",
            "Create tasks, review submissions and provide feedback",
            FileText,
          ],
          [
            "Examinations & results",
            "Record marks, publish grades and track progress",
            GraduationCap,
          ],
          [
            "Study materials",
            "Organize learning resources by class and subject",
            BookOpen,
          ],
          [
            "Quizzes & tests",
            "Build assessments and practice activities",
            ClipboardCheck,
          ],
          [
            "Teacher workspace",
            "Access teaching support and class workflows",
            Users,
          ],
        ].map(([t, d, I]) => (
          <div className="feature-card" key={t}>
            <div className="feature-icon">
              <I />
            </div>
            <h3>{t}</h3>
            <p>{d}</p>
            <span className="muted">Module foundation</span>
          </div>
        ))}
      </div>
    </>
  );
}
function AI({ user }) {
  const [task, setTask] = useState(
      user.role === "student"
        ? "tutor"
        : user.role === "parent"
          ? "parent"
          : "teacher",
    ),
    [prompt, setPrompt] = useState(""),
    [answer, setAnswer] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  async function ask(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setAnswer("");
    try {
      const d = await api(`/ai/${task}`, {
        method: "POST",
        body: JSON.stringify({ prompt }),
      });
      setAnswer(d.answer);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <PageHeading
        eyebrow="GEMINI POWERED"
        title="AI assistant"
        description="Responsible AI support for learning, teaching and school communication."
      />
      <div className="ai-layout">
        <section className="panel ai-panel">
          <div className="ai-badge">
            <Sparkles size={18} /> EduSphere AI
          </div>
          <h2>What can I help you with?</h2>
          <p className="muted">
            AI responses are suggestions. Teachers and administrators remain
            responsible for academic and operational decisions.
          </p>
          <form onSubmit={ask}>
            <label>Choose assistant</label>
            <select value={task} onChange={(e) => setTask(e.target.value)}>
              {(user.role === "admin" || user.role === "teacher"
                ? ["teacher", "test", "evaluate", "analyze", "tutor"]
                : user.role === "parent"
                  ? ["parent"]
                  : ["tutor"]
              ).map((t) => (
                <option value={t}>
                  {
                    {
                      teacher: "Teacher assistant",
                      test: "Test generator",
                      evaluate: "Assignment evaluator",
                      analyze: "Performance analyzer",
                      tutor: "Student tutor",
                      parent: "Parent assistant",
                    }[t]
                  }
                </option>
              ))}
            </select>
            <label>Your prompt or context</label>
            <textarea
              rows="7"
              placeholder="Type a question, topic, rubric, or school context…"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              required
            />
            <button className="primary" disabled={busy || !prompt.trim()}>
              {busy ? "Thinking…" : "Generate response"} <Sparkles size={16} />
            </button>
          </form>
          {error && <p className="error">{error}</p>}
        </section>
        <section className="panel response-panel">
          <h3>Assistant response</h3>
          {answer ? (
            <div className="ai-answer">{answer}</div>
          ) : (
            <Empty text="Your generated answer will appear here. Add a prompt to begin." />
          )}
        </section>
      </div>
    </>
  );
}
function Reports() {
  return (
    <>
      <PageHeading
        eyebrow="INSIGHTS"
        title="Reports & analytics"
        description="Use the dashboard charts and export records from your browser."
      />
      <div className="panel">
        <h3>Export school records</h3>
        <p className="muted">
          Download current attendance, fee, or announcement records as CSV.
        </p>
        <div className="button-row">
          {["attendance", "fee", "announcement"].map((type) => (
            <button
              className="secondary"
              onClick={async () => {
                const rows = await api(`/records?type=${type}`);
                const cols = ["title", "status", "amount", "createdAt"];
                const csv = [
                  cols.join(","),
                  ...rows.map((r) =>
                    cols.map((c) => JSON.stringify(r[c] ?? "")).join(","),
                  ),
                ].join("\n");
                const a = document.createElement("a");
                a.href = URL.createObjectURL(
                  new Blob([csv], { type: "text/csv" }),
                );
                a.download = `${type}-report.csv`;
                a.click();
                URL.revokeObjectURL(a.href);
              }}
            >
              {type} CSV ↓
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
function SettingsPage() {
  return (
    <>
      <PageHeading
        eyebrow="CONFIGURATION"
        title="System settings"
        description="Local environment configuration and school setup checklist."
      />
      <div className="panel">
        <h3>School profile</h3>
        <p className="muted">
          Set the school name, academic session, contact details, grading policy
          and fee rules before production use.
        </p>
        <div className="settings-row">
          <span>Active academic session</span>
          <b>2026–2027</b>
        </div>
        <div className="settings-row">
          <span>AI provider</span>
          <b>Google Gemini (server-side)</b>
        </div>
        <div className="settings-row">
          <span>Authentication</span>
          <b>JWT + HTTP-only cookie</b>
        </div>
      </div>
    </>
  );
}
export default App;
