import { useState } from "react";

const roleConfig = {
  user: {
    avatarBg: "#E1F5EE",
    avatarColor: "#0F6E56",
    accentColor: "#0F6E56",
    accentLight: "#E1F5EE",
    title: "User Portal",
    sub: "Create or access your account",
    badgeLabel: "Creating user account",
    icon: "👤",
    showDept: false,
  },
  admin: {
    avatarBg: "#EEEDFE",
    avatarColor: "#534AB7",
    accentColor: "#534AB7",
    accentLight: "#EEEDFE",
    title: "Admin Portal",
    sub: "Manage and access system settings",
    badgeLabel: "Creating admin account",
    icon: "🛡️",
    showDept: true,
  },
};

const inputStyle = {
  width: "100%",
  padding: "8px 12px",
  fontSize: "14px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  outline: "none",
  height: "38px",
  boxSizing: "border-box",
  background: "#fff",
  color: "#111",
  transition: "border-color 0.15s, box-shadow 0.15s",
};

function InputField({ label, required, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: "14px" }}>
      <label
        style={{
          display: "block",
          fontSize: "12px",
          fontWeight: 500,
          color: "#6b7280",
          marginBottom: "5px",
        }}
      >
        {label} {required && <span style={{ color: "#E24B4A" }}>*</span>}
      </label>
      <input
        {...props}
        onFocus={(e) => { setFocused(true); props.onFocus && props.onFocus(e); }}
        onBlur={(e) => { setFocused(false); props.onBlur && props.onBlur(e); }}
        style={{
          ...inputStyle,
          borderColor: focused ? "#534AB7" : "#d1d5db",
          boxShadow: focused ? "0 0 0 3px rgba(83,74,183,0.1)" : "none",
        }}
      />
    </div>
  );
}

function SelectField({ label, required, children, ...props }) {
  return (
    <div style={{ marginBottom: "14px" }}>
      <label
        style={{
          display: "block",
          fontSize: "12px",
          fontWeight: 500,
          color: "#6b7280",
          marginBottom: "5px",
        }}
      >
        {label} {required && <span style={{ color: "#E24B4A" }}>*</span>}
      </label>
      <select
        {...props}
        style={{
          ...inputStyle,
          cursor: "pointer",
          background: "#fff",
        }}
      >
        {children}
      </select>
    </div>
  );
}

function Toast({ message }) {
  if (!message) return null;
  return (
    <div
      style={{
        position: "fixed",
        bottom: "1.5rem",
        left: "50%",
        transform: "translateX(-50%)",
        background: "#1f2937",
        color: "#fff",
        padding: "10px 20px",
        borderRadius: "8px",
        fontSize: "13px",
        fontWeight: 500,
        zIndex: 1000,
        whiteSpace: "nowrap",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        animation: "fadeIn 0.2s ease",
      }}
    >
      {message}
    </div>
  );
}

function LoginForm({ role, cfg, onSwitchTab }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const handleLogin = () => {
    if (!email || !password) {
      showToast("Please fill in all required fields.");
      return;
    }
    showToast(`${role === "admin" ? "Admin" : "User"} logged in: ${email}`);
  };

  return (
    <>
      <InputField
        label="Email address"
        required
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <InputField
        label="Password"
        required
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        onClick={handleLogin}
        style={{
          width: "100%",
          padding: "10px 0",
          fontSize: "14px",
          fontWeight: 500,
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          background: cfg.accentColor,
          color: "#fff",
          marginTop: "4px",
          transition: "opacity 0.15s",
        }}
        onMouseEnter={(e) => (e.target.style.opacity = "0.88")}
        onMouseLeave={(e) => (e.target.style.opacity = "1")}
      >
        Log in →
      </button>
      <p
        style={{
          textAlign: "center",
          fontSize: "12px",
          color: "#6b7280",
          marginTop: "12px",
        }}
      >
        Don't have an account?{" "}
        <span
          onClick={onSwitchTab}
          style={{
            color: cfg.accentColor,
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Sign up
        </span>
      </p>
      <Toast message={toast} />
    </>
  );
}

function SignupForm({ role, cfg, onSwitchTab }) {
  const [form, setForm] = useState({
    firstName: "",
    surname: "",
    mobile: "",
    email: "",
    department: "",
    password: "",
  });
  const [toast, setToast] = useState("");

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const handleSignup = () => {
    const { firstName, surname, mobile, email, password } = form;
    if (!firstName || !surname || !mobile || !email || !password) {
      showToast("Please fill in all required fields.");
      return;
    }
    if (password.length < 8) {
      showToast("Password must be at least 8 characters.");
      return;
    }
    showToast(
      `${role === "admin" ? "Admin" : "User"} account created for ${firstName} ${surname}!`
    );
  };

  return (
    <>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "11px",
          fontWeight: 500,
          padding: "3px 10px",
          borderRadius: "20px",
          background: cfg.accentLight,
          color: cfg.accentColor,
          marginBottom: "14px",
        }}
      >
        {cfg.icon} {cfg.badgeLabel}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        <InputField
          label="First name"
          required
          type="text"
          placeholder="Jane"
          value={form.firstName}
          onChange={set("firstName")}
        />
        <InputField
          label="Surname"
          required
          type="text"
          placeholder="Smith"
          value={form.surname}
          onChange={set("surname")}
        />
      </div>

      <InputField
        label="Mobile number"
        required
        type="tel"
        placeholder="+91 98765 43210"
        value={form.mobile}
        onChange={set("mobile")}
      />
      <InputField
        label="Email address"
        required
        type="email"
        placeholder="you@example.com"
        value={form.email}
        onChange={set("email")}
      />

      {cfg.showDept && (
        <SelectField
          label="Department"
          value={form.department}
          onChange={set("department")}
        >
          <option value="">Select department…</option>
          <option>Engineering</option>
          <option>Finance</option>
          <option>Operations</option>
          <option>HR</option>
        </SelectField>
      )}

      <InputField
        label="Password"
        required
        type="password"
        placeholder="Min. 8 characters"
        value={form.password}
        onChange={set("password")}
      />

      <button
        onClick={handleSignup}
        style={{
          width: "100%",
          padding: "10px 0",
          fontSize: "14px",
          fontWeight: 500,
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          background: cfg.accentColor,
          color: "#fff",
          marginTop: "4px",
          transition: "opacity 0.15s",
        }}
        onMouseEnter={(e) => (e.target.style.opacity = "0.88")}
        onMouseLeave={(e) => (e.target.style.opacity = "1")}
      >
        Create account →
      </button>

      <p
        style={{
          textAlign: "center",
          fontSize: "12px",
          color: "#6b7280",
          marginTop: "12px",
        }}
      >
        Already registered?{" "}
        <span
          onClick={onSwitchTab}
          style={{
            color: cfg.accentColor,
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Log in
        </span>
      </p>
      <Toast message={toast} />
    </>
  );
}

export default function RegistrationForm() {
  const [role, setRole] = useState("user");
  const [tab, setTab] = useState("login");
  const cfg = roleConfig[role];

  return (
    <>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateX(-50%) translateY(6px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
        * { box-sizing: border-box; }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          background: "#f3f4f6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem 1rem",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ width: "100%", maxWidth: "460px" }}>

          {/* Role toggle */}
          <div
            style={{
              display: "flex",
              background: "#e5e7eb",
              borderRadius: "12px",
              padding: "4px",
              marginBottom: "1.25rem",
            }}
          >
            {["user", "admin"].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                style={{
                  flex: 1,
                  padding: "8px 0",
                  fontSize: "13px",
                  fontWeight: 500,
                  border: "none",
                  borderRadius: "9px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  transition: "all 0.2s",
                  background: role === r ? "#fff" : "transparent",
                  color: role === r ? "#111" : "#6b7280",
                  boxShadow: role === r ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                }}
              >
                {roleConfig[r].icon}{" "}
                {r === "user" ? "User account" : "Admin account"}
              </button>
            ))}
          </div>

          {/* Card */}
          <div
            style={{
              background: "#fff",
              borderRadius: "16px",
              border: "1px solid #e5e7eb",
              padding: "1.5rem",
              boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "1.25rem",
              }}
            >
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: cfg.avatarBg,
                  color: cfg.avatarColor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                  flexShrink: 0,
                }}
              >
                {cfg.icon}
              </div>
              <div>
                <h2
                  style={{
                    fontSize: "17px",
                    fontWeight: 600,
                    color: "#111",
                    margin: 0,
                  }}
                >
                  {cfg.title}
                </h2>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#6b7280",
                    margin: "2px 0 0",
                  }}
                >
                  {cfg.sub}
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div
              style={{
                display: "flex",
                borderBottom: "1px solid #e5e7eb",
                marginBottom: "1.25rem",
              }}
            >
              {["login", "signup"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  style={{
                    flex: 1,
                    padding: "8px 0",
                    fontSize: "13px",
                    fontWeight: 500,
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    color: tab === t ? cfg.accentColor : "#6b7280",
                    borderBottom: tab === t
                      ? `2px solid ${cfg.accentColor}`
                      : "2px solid transparent",
                    marginBottom: "-1px",
                    transition: "all 0.15s",
                  }}
                >
                  {t === "login" ? "Log in" : "Sign up"}
                </button>
              ))}
            </div>

            {/* Form panels */}
            {tab === "login" ? (
              <LoginForm
                role={role}
                cfg={cfg}
                onSwitchTab={() => setTab("signup")}
              />
            ) : (
              <SignupForm
                role={role}
                cfg={cfg}
                onSwitchTab={() => setTab("login")}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
