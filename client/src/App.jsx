import { useEffect, useMemo, useState } from "react";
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
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  RotateCw,
  Bell,
  Activity,
} from "lucide-react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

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

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      className="theme-toggle"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <Moon size={16} /> : <Sun size={16} />}
      <span>{isDark ? "Dark" : "Light"}</span>
    </button>
  );
}

function PanelHeader({
  title,
  collapsed,
  onToggleCollapse,
  onRefresh,
  onClose,
}) {
  return (
    <div className="akkhor-panel-head">
      <h3>{title}</h3>
      <div className="akkhor-panel-tools">
        {onToggleCollapse && (
          <button
            type="button"
            className="tool-btn collapse"
            onClick={onToggleCollapse}
            title={collapsed ? "Expand" : "Collapse"}
            aria-label={collapsed ? "Expand panel" : "Collapse panel"}
          >
            {collapsed ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
          </button>
        )}
        {onRefresh && (
          <button
            type="button"
            className="tool-btn refresh"
            onClick={onRefresh}
            title="Refresh"
            aria-label="Refresh panel"
          >
            <RotateCw size={12} />
          </button>
        )}
        {onClose && (
          <button
            type="button"
            className="tool-btn close"
            onClick={onClose}
            title="Hide"
            aria-label="Hide panel"
          >
            <X size={13} />
          </button>
        )}
      </div>
    </div>
  );
}

function Login({ onLogin, theme, onToggleTheme }) {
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
        <div className="login-top-bar">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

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
    [mobile, setMobile] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("edusphere_theme") || "light",
  );
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("edusphere_theme", theme);
  }, [theme]);

  useEffect(() => {
    api("/auth/me")
      .then((d) => setUser(d.user))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  async function logout() {
    try {
      await api("/auth/logout", { method: "POST" });
    } catch {}
    localStorage.removeItem("school_token");
    setUser(null);
    navigate("/");
  }

  if (loading) return <div className="loading">Loading EduSphere…</div>;
  if (!user)
    return (
      <Login onLogin={setUser} theme={theme} onToggleTheme={toggleTheme} />
    );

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
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <span className="online-dot"></span>
            <span className="muted small-text hide-mobile">
              Local environment
            </span>
            <div className="avatar">{user.name?.[0]}</div>
          </div>
        </header>
        <div className="page-wrap">
          <Routes>
            <Route path="/" element={<Dashboard user={user} theme={theme} />} />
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

function AkkhorEventCalendar({
  announcements = [],
  collapsed,
  onToggleCollapse,
  onRefresh,
  onClose,
}) {
  const [cursorDate, setCursorDate] = useState(() => new Date());
  const [selectedDay, setSelectedDay] = useState(() => new Date().getDate());
  const today = new Date();
  const isCurrentMonth =
    cursorDate.getFullYear() === today.getFullYear() &&
    cursorDate.getMonth() === today.getMonth();

  const eventsByDay = useMemo(() => {
    const map = {};
    for (const item of announcements) {
      const raw = item.date || item.createdAt;
      if (!raw) continue;
      const d = new Date(raw);
      if (
        d.getFullYear() === cursorDate.getFullYear() &&
        d.getMonth() === cursorDate.getMonth()
      ) {
        const dayNum = d.getDate();
        if (!map[dayNum]) map[dayNum] = [];
        map[dayNum].push(item.title || "School Event");
      }
    }
    return map;
  }, [announcements, cursorDate]);

  const monthLabel = cursorDate.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const gridCells = useMemo(() => {
    const year = cursorDate.getFullYear();
    const month = cursorDate.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthLastDay = new Date(year, month, 0).getDate();

    const cells = [];
    for (let i = firstWeekday - 1; i >= 0; i--) {
      cells.push({
        day: prevMonthLastDay - i,
        outside: true,
        isCurrent: false,
      });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({
        day: d,
        outside: false,
        isCurrent: true,
      });
    }
    const remainder = cells.length % 7;
    if (remainder !== 0) {
      for (let next = 1; next <= 7 - remainder; next++) {
        cells.push({
          day: next,
          outside: true,
          isCurrent: false,
        });
      }
    }
    return cells;
  }, [cursorDate]);

  function changeMonth(delta) {
    setCursorDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1),
    );
  }

  const badgeColors = ["purple", "green", "pink", "amber", "cyan"];

  return (
    <section className="akkhor-card">
      <PanelHeader
        title="Event Calendar"
        collapsed={collapsed}
        onToggleCollapse={onToggleCollapse}
        onRefresh={onRefresh}
        onClose={onClose}
      />

      {!collapsed && (
        <div className="akkhor-card-body">
          <div className="ak-cal-nav">
            <button
              type="button"
              className="ak-cal-circle-btn prev"
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="ak-cal-month-title">{monthLabel}</div>
            <button
              type="button"
              className="ak-cal-circle-btn next"
              onClick={() => changeMonth(1)}
              aria-label="Next month"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="ak-cal-grid">
            {WEEKDAYS.map((w) => (
              <div className="ak-cal-dow" key={w}>
                {w}
              </div>
            ))}

            {gridCells.map((cell, idx) => {
              const hasEvent = cell.isCurrent && Boolean(eventsByDay[cell.day]);
              const isTodayBadge =
                cell.isCurrent &&
                isCurrentMonth &&
                cell.day === today.getDate();
              const isSelected = cell.isCurrent && cell.day === selectedDay;
              const tone = badgeColors[(cell.day + idx) % badgeColors.length];

              return (
                <button
                  type="button"
                  key={idx}
                  onClick={() => cell.isCurrent && setSelectedDay(cell.day)}
                  className={`ak-cal-cell ${cell.outside ? "outside" : ""} ${
                    isSelected ? "selected" : ""
                  }`}
                >
                  <span
                    className={`ak-day-num ${
                      isTodayBadge
                        ? "badge-green"
                        : hasEvent
                          ? `badge-${tone}`
                          : ""
                    }`}
                  >
                    {cell.day}
                  </span>
                </button>
              );
            })}
          </div>

          {eventsByDay[selectedDay]?.length ? (
            <div className="ak-cal-note">
              <b>Day {selectedDay}:</b> {eventsByDay[selectedDay].join(" • ")}
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}

function Dashboard({ user, theme }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [refreshTick, setRefreshTick] = useState(0);

  const [collapsed, setCollapsed] = useState({
    chart: false,
    calendar: false,
    notices: false,
    activities: false,
  });

  const [hidden, setHidden] = useState({
    chart: false,
    calendar: false,
    notices: false,
    activities: false,
  });

  const isDark = theme === "dark";

  useEffect(() => {
    setError("");
    api("/dashboard")
      .then(setData)
      .catch((e) => setError(e.message));
  }, [refreshTick]);

  const topStats = [
    {
      key: "students",
      label: "Students",
      value: data?.students ?? 0,
      tone: "green",
      Icon: Users,
    },
    {
      key: "teachers",
      label: "Teachers",
      value: data?.teachers ?? 0,
      tone: "blue",
      Icon: GraduationCap,
    },
    {
      key: "parents",
      label: "Parents",
      value: data?.parents ?? 0,
      tone: "amber",
      Icon: UserRound,
    },
    {
      key: "earnings",
      label: "Total Earnings",
      value: `Rs ${Number(data?.feeCollection ?? 0).toLocaleString()}`,
      tone: "sky",
      Icon: Wallet,
    },
  ];

  const socialTiles = [
    {
      key: "present",
      count: data?.presentAttendance ?? 1,
      label: "Present Today",
      tone: "royal",
      Icon: ClipboardCheck,
    },
    {
      key: "students-tile",
      count: data?.students ?? 1,
      label: "Active Students",
      tone: "azure",
      Icon: Users,
    },
    {
      key: "notices-tile",
      count: data?.announcements?.length ?? 0,
      label: "School Notices",
      tone: "crimson",
      Icon: Megaphone,
    },
    {
      key: "staff-tile",
      count: data?.teachers ?? 1,
      label: "Faculty Members",
      tone: "cobalt",
      Icon: GraduationCap,
    },
  ];

  const notices = useMemo(() => {
    if (data?.announcements?.length) {
      return data.announcements.map((a, idx) => ({
        id: a._id || idx,
        dateLabel: a.createdAt
          ? new Date(a.createdAt).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : "03 Dec, 2026",
        author: a.title || "School Notice",
        ago: "Just now",
        text: a.description || "Official school administration update.",
        tone: ["green", "amber", "pink", "purple"][idx % 4],
      }));
    }
    return [
      {
        id: "n1",
        dateLabel: "03 Dec, 2026",
        author: "Academic Office",
        ago: "10 mins ago",
        text: "Term assessment schedule and syllabus guidelines are available in Academics.",
        tone: "green",
      },
      {
        id: "n2",
        dateLabel: "01 Dec, 2026",
        author: "Accounts Dept",
        ago: "2 hours ago",
        text: "Monthly fee challans and payment records can be reviewed under Fees.",
        tone: "amber",
      },
      {
        id: "n3",
        dateLabel: "28 Nov, 2026",
        author: "Principal Desk",
        ago: "2 days ago",
        text: "Parent-teacher coordination updates and attendance summaries published.",
        tone: "pink",
      },
    ];
  }, [data]);

  const activities = useMemo(() => {
    const items = [
      {
        id: "a1",
        ago: "Just now",
        text: `Dashboard synced for ${user.name}`,
        highlight: user.name,
        tone: "pink",
      },
      {
        id: "a2",
        ago: "5 mins ago",
        text: `Active students count: ${data?.students ?? 0}`,
        highlight: `${data?.students ?? 0}`,
        tone: "green",
      },
      {
        id: "a3",
        ago: "12 mins ago",
        text: `Fee collection recorded: Rs ${Number(
          data?.feeCollection ?? 0,
        ).toLocaleString()}`,
        highlight: `Rs ${Number(data?.feeCollection ?? 0).toLocaleString()}`,
        tone: "blue",
      },
      {
        id: "a4",
        ago: "25 mins ago",
        text: `Attendance present count: ${data?.presentAttendance ?? 0}`,
        highlight: `${data?.presentAttendance ?? 0}`,
        tone: "amber",
      },
    ];
    return items;
  }, [data, user.name]);

  const feeTotal = Number(data?.feeCollection ?? 5000);
  const collectionVal = Math.max(feeTotal, 1000);
  const feesVal = Math.round(collectionVal * 0.72);
  const expensesVal = Math.round(collectionVal * 0.45);

  const axisColor = isDark ? "#94a3b8" : "#64748b";
  const gridColor = isDark ? "rgba(148,163,184,0.14)" : "#e5e7eb";

  return (
    <div className="akkhor-dashboard">
      <div className="akkhor-breadcrumb-bar">
        <div>
          <h1 className="akkhor-page-title">Admin Dashboard</h1>
          <div className="akkhor-breadcrumb">
            <span>Home</span>
            <span>›</span>
            <span className="active">Admin</span>
          </div>
        </div>
        <div className="akkhor-session-tag">
          <CalendarDays size={15} />
          <span>Session: 2026–2027</span>
        </div>
      </div>

      {error && <p className="error">{error}</p>}

      {/* Row 1: 4 Summary Cards */}
      <div className="ak-summary-grid">
        {topStats.map(({ key, label, value, tone, Icon }) => (
          <div className="ak-summary-card" key={key}>
            <div className={`ak-summary-icon tone-${tone}`}>
              <Icon size={28} strokeWidth={2} />
            </div>
            <div className="ak-summary-divider" />
            <div className="ak-summary-meta">
              <div className="ak-summary-label">{label}</div>
              <div className="ak-summary-value">{value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Row 2: Chart (Left) + 2x2 Colored Tiles (Right) */}
      <div className="ak-mid-grid">
        {!hidden.chart && (
          <section className="akkhor-card">
            <PanelHeader
              title="Fees Collection & Expenses"
              collapsed={collapsed.chart}
              onToggleCollapse={() =>
                setCollapsed((c) => ({ ...c, chart: !c.chart }))
              }
              onRefresh={() => setRefreshTick((t) => t + 1)}
              onClose={() => setHidden((h) => ({ ...h, chart: true }))}
            />
            {!collapsed.chart && (
              <div className="akkhor-card-body ak-chart-layout">
                <div className="ak-chart-metrics">
                  <div className="ak-metric-item">
                    <span className="ak-dot blue" />
                    <div>
                      <div className="ak-metric-num">
                        Rs {collectionVal.toLocaleString()}
                      </div>
                      <div className="ak-metric-sub">Collections</div>
                    </div>
                  </div>
                  <div className="ak-metric-item">
                    <span className="ak-dot pink" />
                    <div>
                      <div className="ak-metric-num">
                        Rs {feesVal.toLocaleString()}
                      </div>
                      <div className="ak-metric-sub">Fees</div>
                    </div>
                  </div>
                  <div className="ak-metric-item">
                    <span className="ak-dot amber" />
                    <div>
                      <div className="ak-metric-num">
                        Rs {expensesVal.toLocaleString()}
                      </div>
                      <div className="ak-metric-sub">Expenses</div>
                    </div>
                  </div>
                </div>

                <div className="ak-bar-wrap">
                  <Bar
                    data={{
                      labels: ["Collections", "Fees", "Expenses"],
                      datasets: [
                        {
                          label: "Amount (Rs)",
                          data: [collectionVal, feesVal, expensesVal],
                          backgroundColor: ["#3b82f6", "#ec4899", "#f59e0b"],
                          borderRadius: 4,
                          barThickness: 44,
                        },
                      ],
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: { legend: { display: false } },
                      scales: {
                        x: {
                          grid: { display: false },
                          ticks: { color: axisColor },
                        },
                        y: {
                          beginAtZero: true,
                          grid: { color: gridColor },
                          ticks: { color: axisColor },
                        },
                      },
                    }}
                  />
                </div>
              </div>
            )}
          </section>
        )}

        <div className="ak-tiles-2x2">
          {socialTiles.map(({ key, count, label, tone, Icon }) => (
            <div className={`ak-social-tile tone-${tone}`} key={key}>
              <div className="ak-social-top">
                <Icon size={22} />
                <span>{label}</span>
              </div>
              <div className="ak-social-bottom">
                <span>{label}</span>
                <b>{count}</b>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 3: Event Calendar + Notice Board + Recent Activities */}
      <div className="ak-bottom-grid">
        {!hidden.calendar && (
          <AkkhorEventCalendar
            announcements={data?.announcements || []}
            collapsed={collapsed.calendar}
            onToggleCollapse={() =>
              setCollapsed((c) => ({ ...c, calendar: !c.calendar }))
            }
            onRefresh={() => setRefreshTick((t) => t + 1)}
            onClose={() => setHidden((h) => ({ ...h, calendar: true }))}
          />
        )}

        {!hidden.notices && (
          <section className="akkhor-card">
            <PanelHeader
              title="Notice Board"
              collapsed={collapsed.notices}
              onToggleCollapse={() =>
                setCollapsed((c) => ({ ...c, notices: !c.notices }))
              }
              onRefresh={() => setRefreshTick((t) => t + 1)}
              onClose={() => setHidden((h) => ({ ...h, notices: true }))}
            />
            {!collapsed.notices && (
              <div className="akkhor-card-body ak-scroll-list">
                {notices.map((n) => (
                  <div className="ak-notice-item" key={n.id}>
                    <span className={`ak-date-pill tone-${n.tone}`}>
                      {n.dateLabel}
                    </span>
                    <div className="ak-notice-meta">
                      <b className={`tone-text-${n.tone}`}>{n.author}</b>
                      <span>{n.ago}</span>
                    </div>
                    <p className="ak-notice-text">{n.text}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {!hidden.activities && (
          <section className="akkhor-card">
            <PanelHeader
              title="Recent Activities"
              collapsed={collapsed.activities}
              onToggleCollapse={() =>
                setCollapsed((c) => ({ ...c, activities: !c.activities }))
              }
              onRefresh={() => setRefreshTick((t) => t + 1)}
              onClose={() => setHidden((h) => ({ ...h, activities: true }))}
            />
            {!collapsed.activities && (
              <div className="akkhor-card-body ak-scroll-list">
                {activities.map((act, idx) => (
                  <div className="ak-activity-item" key={act.id}>
                    <div className="ak-activity-rail">
                      <span className={`ak-ring tone-${act.tone}`} />
                      {idx < activities.length - 1 && (
                        <span className="ak-rail-line" />
                      )}
                    </div>
                    <div className="ak-activity-content">
                      <div className="ak-activity-time">{act.ago}</div>
                      <div className="ak-activity-desc">{act.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      {(hidden.chart ||
        hidden.calendar ||
        hidden.notices ||
        hidden.activities) && (
        <div className="ak-restore-bar">
          <button
            type="button"
            className="secondary"
            onClick={() =>
              setHidden({
                chart: false,
                calendar: false,
                notices: false,
                activities: false,
              })
            }
          >
            Restore hidden widgets
          </button>
        </div>
      )}

      <footer className="akkhor-footer">
        <span>© Copyrights EduSphere 2026. All rights reserved.</span>
        <span>
          <Bell size={13} /> School ERP Workspace
        </span>
      </footer>
    </div>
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
                <option key={t} value={t}>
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
              key={type}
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
