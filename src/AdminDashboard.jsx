import { useState, useEffect, useCallback } from "react";

// ── CONFIG ──────────────────────────────────────────────────────────────────
const API_BASE = process.env.REACT_APP_API_BASE_URL || "http://localhost:8080";

// WhatsApp template message sent to client
const buildWhatsAppMessage = (name) =>
  `Hello ${name}! 👋\n\nThank you for contacting *MMClicks Photography*. 📸\n\nWe have received your enquiry and will get back to you shortly to discuss your requirements.\n\nFeel free to reach us anytime!\n\n— MMClicks Team`;

// Build wa.me link (strips non-digits, prepends 91 if needed)
const buildWaLink = (phone, name) => {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 10) digits = "91" + digits;
  const msg = encodeURIComponent(buildWhatsAppMessage(name));
  return `https://wa.me/${digits}?text=${msg}`;
};

// ── HELPERS ─────────────────────────────────────────────────────────────────
const STATUS_STYLES = {
  PENDING:   { bg: "#FAEEDA", color: "#854F0B", label: "Pending" },
  CONFIRMED: { bg: "#EAF3DE", color: "#3B6D11", label: "Confirmed" },
  CANCELLED: { bg: "#FCEBEB", color: "#A32D2D", label: "Cancelled" },
  COMPLETED: { bg: "#E1F5EE", color: "#0F6E56", label: "Completed" },
};
// eslint-disable-next-line no-unused-vars
const Badge = ({ status }) => {
  const s = STATUS_STYLES[status] || STATUS_STYLES.PENDING;
  return (
    <span style={{
      background: s.bg, color: s.color,
      fontSize: 11, fontWeight: 600, padding: "3px 10px",
      borderRadius: 20, whiteSpace: "nowrap",
    }}>
      {s.label}
    </span>
  );
};

const StarRating = ({ rating }) => (
  <span style={{ color: "#BA7517", fontSize: 13, letterSpacing: 1 }}>
    {"★".repeat(rating)}{"☆".repeat(5 - rating)}
  </span>
);

const Avatar = ({ name, size = 38, color = "#185FA5", bg = "#E6F1FB" }) => {
  const initials = name
    ? name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase()
    : "?";
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: bg, color, fontSize: size * 0.35,
      fontWeight: 600, display: "flex", alignItems: "center",
      justifyContent: "center", flexShrink: 0,
    }}>
      {initials}
    </div>
  );
};

// ── STAT CARD ────────────────────────────────────────────────────────────────
const StatCard = ({ label, value, accent }) => (
  <div style={{
    background: "#1a1a1a", border: "0.5px solid #2e2e2e",
    borderRadius: 12, padding: "1rem 1.2rem",
  }}>
    <div style={{ fontSize: 11, color: "#888", marginBottom: 6, letterSpacing: "0.05em", textTransform: "uppercase" }}>
      {label}
    </div>
    <div style={{ fontSize: 26, fontWeight: 600, color: accent || "#f0e6c8" }}>
      {value}
    </div>
  </div>
);

// ── BOOKING ROW ──────────────────────────────────────────────────────────────
const BookingRow = ({ booking, onStatusChange, onWhatsAppSent }) => {
  const [sending, setSending] = useState(false);
  const [updating, setUpdating] = useState(false);

  const handleWhatsApp = async () => {
    const link = buildWaLink(booking.phone, booking.name);
    window.open(link, "_blank");

    // Mark as sent in backend
    setSending(true);
    try {
      await fetch(`${API_BASE}/api/admin/bookings/${booking.id}/send-whatsapp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      onWhatsAppSent(booking.id);
    } catch (e) {
      console.error("Failed to mark WhatsApp sent:", e);
    } finally {
      setSending(false);
    }
  };

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setUpdating(true);
    try {
      await fetch(`${API_BASE}/api/admin/bookings/${booking.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      onStatusChange(booking.id, newStatus);
    } catch (e) {
      console.error("Status update failed:", e);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <tr style={{ borderBottom: "0.5px solid #2a2a2a" }}>
      {/* Client */}
      <td style={tdStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar name={booking.name} bg="#1e2d1e" color="#5DCAA5" />
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#f0e6c8" }}>{booking.name}</div>
            <div style={{ fontSize: 11, color: "#666", marginTop: 1 }}>{booking.email}</div>
          </div>
        </div>
      </td>
      {/* Phone */}
      <td style={tdStyle}>
        <span style={{ fontSize: 13, color: "#aaa", fontFamily: "monospace" }}>{booking.phone}</span>
      </td>
      {/* Event */}
      <td style={tdStyle}>
        <span style={{ fontSize: 13, color: "#ccc" }}>{booking.eventType}</span>
      </td>
      {/* Date */}
      <td style={tdStyle}>
        <span style={{ fontSize: 13, color: "#aaa" }}>
          {booking.eventDate
            ? new Date(booking.eventDate).toLocaleDateString("en-IN", {
                day: "2-digit", month: "short", year: "numeric",
              })
            : "—"}
        </span>
      </td>
      {/* Status */}
      <td style={tdStyle}>
        <select
          value={booking.status || "PENDING"}
          onChange={handleStatusChange}
          disabled={updating}
          style={{
            background: "#1a1a1a", border: "0.5px solid #333",
            color: "#f0e6c8", fontSize: 12, padding: "4px 8px",
            borderRadius: 8, cursor: "pointer", outline: "none",
          }}
        >
          {Object.keys(STATUS_STYLES).map((s) => (
            <option key={s} value={s}>{STATUS_STYLES[s].label}</option>
          ))}
        </select>
      </td>
      {/* WhatsApp */}
      <td style={tdStyle}>
        {booking.whatsappSent ? (
          <span style={{
            fontSize: 12, color: "#5DCAA5", display: "flex",
            alignItems: "center", gap: 4,
          }}>
            ✓ Sent
          </span>
        ) : (
          <button
            onClick={handleWhatsApp}
            disabled={sending}
            style={{
              display: "inline-flex", alignItems: "center", gap: 5,
              fontSize: 12, fontWeight: 600, padding: "5px 12px",
              borderRadius: 8, border: "0.5px solid #3a5c3a",
              background: "#1a2e1a", color: "#5DCAA5",
              cursor: "pointer", whiteSpace: "nowrap",
              opacity: sending ? 0.5 : 1,
            }}
          >
            {sending ? "Opening…" : "📲 Send WhatsApp"}
          </button>
        )}
      </td>
      {/* Message preview */}
      <td style={{ ...tdStyle, maxWidth: 180 }}>
        <span style={{
          fontSize: 12, color: "#666",
          overflow: "hidden", textOverflow: "ellipsis",
          whiteSpace: "nowrap", display: "block",
        }} title={booking.message}>
          {booking.message || "—"}
        </span>
      </td>
    </tr>
  );
};

const tdStyle = {
  padding: "12px 14px",
  verticalAlign: "middle",
};

// ── REVIEW CARD ──────────────────────────────────────────────────────────────
const ReviewCard = ({ review }) => (
  <div style={{
    background: "#161616", border: "0.5px solid #2a2a2a",
    borderRadius: 14, padding: "1rem 1.2rem",
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
      <Avatar name={review.name} bg="#1e1a2e" color="#AFA9EC" size={40} />
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#f0e6c8" }}>{review.name}</div>
        <div style={{ fontSize: 11, color: "#666" }}>{review.event || review.eventType}</div>
      </div>
      <div style={{ marginLeft: "auto" }}>
        <StarRating rating={review.rating || 5} />
      </div>
    </div>
    <p style={{ fontSize: 13, color: "#999", lineHeight: 1.6, margin: 0 }}>
      "{review.text || review.message || review.comment}"
    </p>
  </div>
);

// ── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [tab, setTab] = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [bRes, rRes] = await Promise.all([
        fetch(`${API_BASE}/api/admin/bookings`),
        fetch(`${API_BASE}/api/reviews`),
      ]);
      if (!bRes.ok) throw new Error("Failed to fetch bookings");
      const bData = await bRes.json();
      setBookings(bData);
      if (rRes.ok) {
        const rData = await rRes.json();
        setReviews(rData);
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleStatusChange = (id, newStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    );
  };

  const handleWhatsAppSent = (id) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, whatsappSent: true } : b))
    );
  };

  // Filtered bookings
  const filtered = bookings.filter((b) => {
    const matchSearch =
      !search ||
      b.name?.toLowerCase().includes(search.toLowerCase()) ||
      b.phone?.includes(search) ||
      b.email?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "ALL" || b.status === filterStatus;
    return matchSearch && matchStatus;
  });

  // Stats
  const total = bookings.length;
  const confirmed = bookings.filter((b) => b.status === "CONFIRMED").length;
  const pending = bookings.filter((b) => b.status === "PENDING").length;
  const waSent = bookings.filter((b) => b.whatsappSent).length;

  // ── RENDER ─────────────────────────────────────────────────────────────────
  return (
    <div style={{
      minHeight: "100vh",
      background: "#0e0e0e",
      fontFamily: "'DM Sans', sans-serif",
      color: "#f0e6c8",
      padding: "2rem",
    }}>
      {/* Google Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@600&display=swap"
        rel="stylesheet"
      />

      {/* Header */}
      <div style={{
        display: "flex", alignItems: "center",
        justifyContent: "space-between", marginBottom: "2rem",
      }}>
        <div>
          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 28, fontWeight: 600, color: "#c9a96e",
            letterSpacing: "0.02em",
          }}>
            MMClicks
          </div>
          <div style={{ fontSize: 13, color: "#666", marginTop: 2 }}>
            Admin Dashboard
          </div>
        </div>
        <button
          onClick={fetchData}
          style={{
            fontSize: 12, padding: "7px 16px", borderRadius: 8,
            border: "0.5px solid #333", background: "#1a1a1a",
            color: "#aaa", cursor: "pointer",
          }}
        >
          ↻ Refresh
        </button>
      </div>

      {/* Stats */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 12, marginBottom: "2rem",
      }}>
        <StatCard label="Total Enquiries" value={total} />
        <StatCard label="Confirmed" value={confirmed} accent="#5DCAA5" />
        <StatCard label="Pending" value={pending} accent="#EF9F27" />
        <StatCard label="WhatsApp Sent" value={waSent} accent="#c9a96e" />
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex", gap: 4,
        borderBottom: "0.5px solid #2a2a2a", marginBottom: "1.5rem",
      }}>
        {["bookings", "reviews"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: "8px 20px", fontSize: 13, fontWeight: 500,
              border: "none", background: "none", cursor: "pointer",
              color: tab === t ? "#c9a96e" : "#555",
              borderBottom: tab === t ? "2px solid #c9a96e" : "2px solid transparent",
              marginBottom: -1, textTransform: "capitalize",
            }}
          >
            {t === "bookings" ? "Bookings & Enquiries" : "Reviews"}
          </button>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div style={{
          background: "#2a1010", border: "0.5px solid #5c2020",
          borderRadius: 10, padding: "0.75rem 1rem",
          fontSize: 13, color: "#f09595", marginBottom: "1rem",
        }}>
          ⚠ {error} — check that your Spring Boot server is running on {API_BASE}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div style={{ textAlign: "center", padding: "3rem", color: "#444" }}>
          Loading…
        </div>
      )}

      {/* Bookings Tab */}
      {!loading && tab === "bookings" && (
        <>
          {/* Filters */}
          <div style={{
            display: "flex", gap: 10, marginBottom: "1rem", alignItems: "center",
          }}>
            <input
              type="text"
              placeholder="Search by name, phone or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                flex: 1, background: "#1a1a1a", border: "0.5px solid #333",
                borderRadius: 8, padding: "8px 12px", fontSize: 13,
                color: "#f0e6c8", outline: "none",
              }}
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={{
                background: "#1a1a1a", border: "0.5px solid #333",
                borderRadius: 8, padding: "8px 12px", fontSize: 13,
                color: "#f0e6c8", cursor: "pointer", outline: "none",
              }}
            >
              <option value="ALL">All statuses</option>
              {Object.entries(STATUS_STYLES).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </div>

          {/* Table */}
          <div style={{
            background: "#111", border: "0.5px solid #2a2a2a",
            borderRadius: 14, overflow: "auto",
          }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 820 }}>
              <thead>
                <tr style={{ borderBottom: "0.5px solid #2a2a2a" }}>
                  {["Client", "Phone", "Event", "Date", "Status", "WhatsApp", "Message"].map((h) => (
                    <th key={h} style={{
                      padding: "10px 14px", fontSize: 11, fontWeight: 600,
                      color: "#555", textAlign: "left", textTransform: "uppercase",
                      letterSpacing: "0.06em", background: "#0e0e0e",
                    }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{
                      textAlign: "center", padding: "3rem",
                      color: "#444", fontSize: 14,
                    }}>
                      No bookings found
                    </td>
                  </tr>
                ) : (
                  filtered.map((b) => (
                    <BookingRow
                      key={b.id}
                      booking={b}
                      onStatusChange={handleStatusChange}
                      onWhatsAppSent={handleWhatsAppSent}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div style={{ fontSize: 12, color: "#444", marginTop: 8, textAlign: "right" }}>
            Showing {filtered.length} of {total} bookings
          </div>
        </>
      )}

      {/* Reviews Tab */}
      {!loading && tab === "reviews" && (
        <>
          {reviews.length === 0 ? (
            <div style={{ textAlign: "center", padding: "3rem", color: "#444", fontSize: 14 }}>
              No reviews yet
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 14,
            }}>
              {reviews.map((r) => (
                <ReviewCard key={r.id} review={r} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
