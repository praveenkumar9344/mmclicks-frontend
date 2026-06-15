import { useState } from "react";

const ADMIN_USERNAME = "mmclicks_gopi";
const ADMIN_PASSWORD = "MMClicks@gopi";

export default function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleLogin = () => {
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      sessionStorage.setItem("mmclicks_admin_auth", "true");
      onLogin();
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#0e0e0e",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <div style={{
        background: "#161616", border: "0.5px solid #2e2e2e",
        borderRadius: 18, padding: "44px 40px", width: "100%", maxWidth: 400,
        boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 28, fontWeight: 700, color: "#c9a96e",
          }}>MMClicks</div>
          <div style={{ fontSize: 13, color: "#555", marginTop: 4 }}>
            Admin Portal
          </div>
        </div>

        {/* Username */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 11, color: "#666", letterSpacing: 1 }}>
            USERNAME
          </label>
          <input
            type="text"
            value={username}
            onChange={e => { setUsername(e.target.value); setError(""); }}
            onKeyDown={e => e.key === "Enter" && handleLogin()}
            placeholder="Enter username"
            style={{
              width: "100%", marginTop: 6, padding: "11px 14px",
              background: "#1a1a1a", border: "0.5px solid #333",
              borderRadius: 10, color: "#f0e6c8", fontSize: 14,
              outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 11, color: "#666", letterSpacing: 1 }}>
            PASSWORD
          </label>
          <div style={{ position: "relative", marginTop: 6 }}>
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={e => { setPassword(e.target.value); setError(""); }}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
              placeholder="Enter password"
              style={{
                width: "100%", padding: "11px 42px 11px 14px",
                background: "#1a1a1a", border: "0.5px solid #333",
                borderRadius: 10, color: "#f0e6c8", fontSize: 14,
                outline: "none", boxSizing: "border-box",
              }}
            />
            <button
              onClick={() => setShowPass(!showPass)}
              style={{
                position: "absolute", right: 12, top: "50%",
                transform: "translateY(-50%)", background: "none",
                border: "none", color: "#555", cursor: "pointer", fontSize: 16,
              }}
            >{showPass ? "🙈" : "👁"}</button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div style={{
            background: "#2a1010", border: "0.5px solid #5c2020",
            borderRadius: 8, padding: "10px 14px",
            fontSize: 13, color: "#f09595", marginBottom: 16,
          }}>
            ⚠ {error}
          </div>
        )}

        {/* Login Button */}
        <button
          onClick={handleLogin}
          style={{
            width: "100%", background: "#c9a96e", color: "#0e0e0e",
            border: "none", borderRadius: 40, padding: "13px",
            fontSize: 15, fontWeight: 700, cursor: "pointer",
            letterSpacing: 0.5, fontFamily: "Georgia, serif",
          }}
        >
          Login →
        </button>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "#333" }}>
          🔒 Secured Admin Access
        </div>
      </div>
    </div>
  );
}