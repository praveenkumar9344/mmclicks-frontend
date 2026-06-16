import { useState, useEffect } from "react";
import AdminDashboard from "./AdminDashboard";
import AdminLogin from "./AdminLogin";
const API = process.env.REACT_APP_API_BASE_URL || "http://localhost:8080";

const C = {
  gold: "#C9972F",
  goldLight: "#F0C96E",
  goldDark: "#8A6420",
  rose: "#C0465A",
  roseSoft: "#F9E8EB",
  cream: "#FDF8F2",
  charcoal: "#1A1410",
  muted: "#6B5E52",
  border: "#E8DCCC",
  white: "#FFFFFF",
};

const EVENTS = [
  { icon: "💍", label: "Wedding", desc: "Complete ceremonies & decor", img: "https://www.athiniphotos.in/wp-content/uploads/2022/11/MAHE5719a-scaled.jpg" },
  { icon: "🎂", label: "Birthday", desc: "All age celebrations", img: "https://th.bing.com/th/id/R.db8bde1b1bdbdfd9e606c02876e0ce60?rik=k6XRjLjDcA2N8g&riu=http%3a%2f%2f5.imimg.com%2fdata5%2fSELLER%2fDefault%2f2022%2f6%2fJF%2fKY%2fLJ%2f32023105%2fbirthday-photography-1000x1000.jpg&ehk=i8rIZ3%2fx1Pkw34D9eWjnSRslOf%2fuPbHNsuetgDXRXRc%3d&risl=&pid=ImgRaw&r=0" },
  { icon: "🌸", label: "Puberty", desc: "Traditional celebrations", img: "https://wevaphotography.com/wp-content/uploads/2022/04/Tamil-Puberty-ceremony-photos.jpg" },
  { icon: "🎓", label: "Graduation", desc: "Achievement milestones", img: "https://b1292217.smushcdn.com/1292217/wp-content/uploads/2015/05/commencement-2014-1121.jpg?lossy=1&strip=1&webp=1" },
  { icon: "📸", label: "Portraits", desc: "Studio & outdoor shoots", img: "https://cdn.pixabay.com/photo/2022/09/07/18/50/human-7439391_960_720.jpg" },
  { icon: "🎉", label: "Functions", desc: "Corporate & private events", img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&q=80" },
  { icon: "👶", label: "Naming Ceremony", desc: "Baby's first celebration", img: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400&q=80" },
  { icon: "💫", label: "Engagement", desc: "Ring exchange events", img: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=400&q=80" },
];

const GALLERY_IMAGES = [
  { src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80", label: "Wedding Ceremony", span: 2 },
  { src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&q=80", label: "Birthday Celebration", span: 1 },
  { src: "https://tse3.mm.bing.net/th/id/OIP.vCynkx2P6Kvqu7Giz7KJqgHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", label: "Bridal Portrait", span: 1 },
  { src: "https://b1292217.smushcdn.com/1292217/wp-content/uploads/2015/05/commencement-2014-1121.jpg?lossy=1&strip=1&webp=1", label: "Graduation Day", span: 1 },
  { src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80", label: "Grand Function", span: 2 },
  { src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=400&q=80", label: "Engagement", span: 1 },
  { src: "https://cdn.pixabay.com/photo/2022/09/07/18/50/human-7439391_960_720.jpg", label: "Portrait Shoot", span: 1 },
  { src: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400&q=80", label: "Naming Ceremony", span: 1 },
];

const SOCIAL_LINKS = [
  { name: "Instagram", url: "https://www.instagram.com/mmclickss?igsh=bHVqc294Z2VtODM5" },
  { name: "Facebook", url: "https://www.facebook.com/215778608288191/" },
  { name: "YouTube", url: "https://www.youtube.com/@mmclicks1084" },
  { name: "WhatsApp", url: "https://wa.me/919941004450" },
];

// ── Responsive hook ──────────────────────────────────────────────────────────
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return width;
}

function Stars({ count = 5 }) {
  return <span style={{ color: C.gold, fontSize: 14, letterSpacing: 1 }}>{"★".repeat(count)}</span>;
}

function Avatar({ initials, bg = C.gold }) {
  return (
    <div style={{ width: 46, height: 46, borderRadius: "50%", background: bg, color: C.white, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15, flexShrink: 0, fontFamily: "serif" }}>
      {initials}
    </div>
  );
}

// ── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useWindowWidth() < 768;

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const navLinks = [
    { label: "Services", id: "services" },
    { label: "Gallery", id: "gallery" },
    { label: "Reviews", id: "reviews" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled || menuOpen ? "rgba(253,248,242,0.97)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
        borderBottom: scrolled || menuOpen ? "1px solid " + C.border : "none",
        transition: "all 0.35s ease",
        padding: isMobile ? "0 4vw" : "0 5vw",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 64,
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 20 }}></span>
          <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: isMobile ? 18 : 20, color: scrolled || menuOpen ? C.charcoal : C.white, letterSpacing: 0.5 }}>
            MMClicks
          </span>
        </div>

        {/* Desktop nav */}
        {!isMobile && (
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            {navLinks.map(t => (
              <button key={t.id} onClick={() => scrollTo(t.id)}
                style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "Georgia, serif", fontSize: 14, color: scrolled ? C.muted : "rgba(255,255,255,0.88)", letterSpacing: 0.3, transition: "color 0.2s", padding: 0 }}>
                {t.label}
              </button>
            ))}
            <button onClick={() => scrollTo("book")}
              style={{ background: C.gold, color: C.white, padding: "9px 22px", borderRadius: 30, fontSize: 13, fontWeight: 600, border: "none", cursor: "pointer", letterSpacing: 0.5, fontFamily: "Georgia, serif", boxShadow: "0 2px 12px rgba(201,151,47,0.35)" }}>
              Feedback
            </button>
          </div>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <button onClick={() => setMenuOpen(o => !o)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 8, display: "flex", flexDirection: "column", gap: 5 }}>
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: "block", width: 24, height: 2,
                background: scrolled || menuOpen ? C.charcoal : C.white,
                borderRadius: 2, transition: "all 0.25s",
                transform: menuOpen && i === 0 ? "rotate(45deg) translate(5px, 5px)" : menuOpen && i === 2 ? "rotate(-45deg) translate(5px, -5px)" : "none",
                opacity: menuOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        )}
      </nav>

      {/* Mobile dropdown menu */}
      {isMobile && menuOpen && (
        <div style={{
          position: "fixed", top: 64, left: 0, right: 0, zIndex: 99,
          background: "rgba(253,248,242,0.98)",
          borderBottom: "1px solid " + C.border,
          padding: "16px 24px 24px",
          display: "flex", flexDirection: "column", gap: 4,
        }}>
          {navLinks.map(t => (
            <button key={t.id} onClick={() => scrollTo(t.id)}
              style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "Georgia, serif", fontSize: 16, color: C.charcoal, padding: "12px 0", textAlign: "left", borderBottom: "1px solid " + C.border }}>
              {t.label}
            </button>
          ))}
          <button onClick={() => scrollTo("book")}
            style={{ marginTop: 12, background: C.gold, color: C.white, padding: "12px 22px", borderRadius: 30, fontSize: 14, fontWeight: 600, border: "none", cursor: "pointer", fontFamily: "Georgia, serif" }}>
            Leave a Review ✦
          </button>
        </div>
      )}
    </>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const isMobile = useWindowWidth() < 768;
  return (
    <section style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #1A0E06 0%, #2E1A0A 40%, #5C2D18 100%)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      textAlign: "center",
      padding: isMobile ? "100px 6vw 60px" : "100px 5vw 60px",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: "10%", left: "8%", width: 340, height: 340, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,151,47,0.18) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "15%", right: "6%", width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(192,70,90,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(201,151,47,0.15)", border: "1px solid rgba(201,151,47,0.4)", borderRadius: 30, padding: "7px 20px", marginBottom: 32, color: C.goldLight, fontSize: isMobile ? 11 : 13, letterSpacing: 1.2, fontFamily: "Georgia, serif" }}>
        ✦ &nbsp;India's Premier Event Photography Platform
      </div>

      <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: isMobile ? "clamp(32px, 9vw, 48px)" : "clamp(38px, 6vw, 76px)", fontWeight: 700, color: C.white, lineHeight: 1.12, margin: "0 0 24px", maxWidth: 800 }}>
        Every Moment Deserves to Be{" "}<span style={{ color: C.goldLight, fontStyle: "italic" }}>Remembered</span>
      </h1>

      <p style={{ fontFamily: "Georgia, serif", fontSize: isMobile ? 14 : "clamp(15px, 2vw, 20px)", color: "rgba(255,255,255,0.68)", maxWidth: 560, lineHeight: 1.7, marginBottom: 44 }}>
        From intimate weddings to grand celebrations — book trusted photographers, decorators, and artists.
      </p>

      {/* Stats — 2×2 grid on mobile, row on desktop */}
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, auto)",
        gap: isMobile ? "24px 32px" : "0 48px",
        marginTop: 48,
        width: isMobile ? "100%" : "auto",
        maxWidth: isMobile ? 320 : "none",
      }}>
        {[
          { n: "1200+", label: "Events Shot" },
          { n: "450+", label: "Happy Clients" },
          { n: "50+", label: "Pro Vendors" },
          { n: "4.9 ★", label: "Avg Rating" },
        ].map(s => (
          <div key={s.label} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: isMobile ? 26 : 30, fontWeight: 700, color: C.goldLight }}>{s.n}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: 1 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Events Grid ───────────────────────────────────────────────────────────────
function EventsGrid() {
  const [hovered, setHovered] = useState(null);
  const isMobile = useWindowWidth() < 768;
  return (
    <section style={{ padding: isMobile ? "60px 4vw" : "80px 5vw", background: C.cream }} id="services">
      <div style={{ textAlign: "center", marginBottom: 50 }}>
        <p style={{ color: C.gold, fontFamily: "Georgia, serif", fontSize: 13, letterSpacing: 2, marginBottom: 10 }}>WE CAPTURE</p>
        <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(28px, 4vw, 44px)", color: C.charcoal, margin: 0 }}>Every Occasion, Every Emotion</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(auto-fill, minmax(210px, 1fr))", gap: isMobile ? 14 : 22, maxWidth: 1100, margin: "0 auto" }}>
        {EVENTS.map((ev, i) => (
          <div key={ev.label}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{ background: C.white, borderRadius: 18, border: "1px solid " + (hovered === i ? C.gold : C.border), overflow: "hidden", cursor: "pointer", transform: hovered === i ? "translateY(-7px)" : "translateY(0)", boxShadow: hovered === i ? "0 18px 45px rgba(201,151,47,0.18)" : "0 2px 8px rgba(0,0,0,0.05)", transition: "all 0.25s ease" }}
          >
            <div style={{ position: "relative", height: isMobile ? 110 : 150, overflow: "hidden" }}>
              <img src={ev.img} alt={ev.label} style={{ width: "100%", height: "100%", objectFit: "cover", transform: hovered === i ? "scale(1.07)" : "scale(1)", transition: "transform 0.4s ease" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,20,16,0.55) 0%, transparent 60%)" }} />
              <div style={{ position: "absolute", top: 8, right: 8, background: "rgba(255,255,255,0.92)", borderRadius: 30, padding: "3px 8px", fontSize: isMobile ? 14 : 18, boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}>{ev.icon}</div>
            </div>
            <div style={{ padding: isMobile ? "12px 12px 14px" : "16px 18px 20px" }}>
              <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: isMobile ? 14 : 17, fontWeight: 700, color: C.charcoal, marginBottom: 4 }}>{ev.label}</div>
              <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.5 }}>{ev.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Gallery ───────────────────────────────────────────────────────────────────
function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  const isMobile = useWindowWidth() < 768;

  // On mobile, show all as single span (no span-2)
  return (
    <section style={{ padding: isMobile ? "60px 4vw" : "80px 5vw", background: C.charcoal }} id="gallery">
      <div style={{ textAlign: "center", marginBottom: 50 }}>
        <p style={{ color: C.gold, fontFamily: "Georgia, serif", fontSize: 13, letterSpacing: 2, marginBottom: 10 }}>OUR WORK</p>
        <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(28px, 4vw, 44px)", color: C.white, margin: 0 }}>Moments We've Captured</h2>
        <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "Georgia, serif", fontSize: 14, marginTop: 12 }}>Tap any photo to enlarge</p>
      </div>
      <div style={{
        maxWidth: 1100, margin: "0 auto",
        display: "grid",
        gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
        gap: isMobile ? 10 : 14,
      }}>
        {GALLERY_IMAGES.map((img, i) => (
          <div key={i} onClick={() => setLightbox(img)}
            style={{
              gridColumn: isMobile ? "span 1" : (img.span === 2 ? "span 2" : "span 1"),
              borderRadius: isMobile ? 10 : 14,
              overflow: "hidden", cursor: "pointer", position: "relative",
              aspectRatio: isMobile ? "4/3" : (img.span === 2 ? "16/7" : "4/3"),
            }}
          >
            <img src={img.src} alt={img.label}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.4s ease" }}
              onMouseOver={e => { e.currentTarget.style.transform = "scale(1.06)"; }}
              onMouseOut={e => { e.currentTarget.style.transform = "scale(1)"; }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)" }}>
              <div style={{ position: "absolute", bottom: isMobile ? 8 : 14, left: isMobile ? 10 : 16, color: C.white, fontFamily: "'Playfair Display', Georgia, serif", fontSize: isMobile ? 12 : 15, fontWeight: 700 }}>{img.label}</div>
            </div>
          </div>
        ))}
      </div>

      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", cursor: "zoom-out", padding: "20px" }}>
          <div style={{ position: "relative", maxWidth: "92vw", maxHeight: "85vh" }}>
            <img src={lightbox.src.replace("w=400", "w=1000").replace("w=600", "w=1200")} alt={lightbox.label}
              style={{ maxWidth: "92vw", maxHeight: "75vh", borderRadius: 12, objectFit: "contain", boxShadow: "0 30px 80px rgba(0,0,0,0.6)" }} />
            <div style={{ textAlign: "center", color: C.goldLight, fontFamily: "'Playfair Display', Georgia, serif", fontSize: 16, marginTop: 14 }}>{lightbox.label}</div>
            <button onClick={() => setLightbox(null)} style={{ position: "absolute", top: -16, right: -8, width: 36, height: 36, borderRadius: "50%", background: C.gold, border: "none", color: C.white, fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
          </div>
        </div>
      )}
    </section>
  );
}

// ── Contact ───────────────────────────────────────────────────────────────────
function Contact() {
  const [sent, setSent] = useState(false);
  const isMobile = useWindowWidth() < 768;
  const [cform, setCform] = useState({
    name: "", phone: "", email: "", eventType: "", eventDate: "", location: "", message: ""
  });
  // Per-field errors — null = untouched, "" = valid, "msg" = error
  const [errors, setErrors] = useState({ name: null, phone: null, email: null, eventDate: null });

  // ── Validators ────────────────────────────────────────────────────────────
  const validateName = (v) => {
    if (!v.trim()) return "Full name is required.";
    if (v.trim().length < 2) return "Name must be at least 2 characters.";
    return "";
  };

  const validatePhone = (v) => {
    const digits = v.replace(/\D/g, "");
    if (!v.trim()) return "Phone number is required.";
    if (/[a-zA-Z]/.test(v)) return "Phone number must contain digits only — no letters.";
    if (digits.length !== 10) return `Phone must be exactly 10 digits. You entered ${digits.length}.`;
    return "";
  };

  const validateEmail = (v) => {
    if (!v.trim()) return ""; // email is optional
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(v)) return "Enter a valid email like example@gmail.com";
    return "";
  };

  const validateDate = (masked) => {
    if (!masked) return ""; // date is optional
    if (masked.length < 10) return "Enter a complete date in DD/MM/YYYY format.";
    const parts = masked.split("/");
    if (parts.length !== 3) return "Use DD/MM/YYYY format.";
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);
    const currentYear = new Date().getFullYear();
    if (day < 1 || day > 31) return `Day must be 01–31. You entered "${parts[0]}".`;
    if (month < 1 || month > 12) return `Month must be 01–12. You entered "${parts[1]}".`;
    const daysInMonth = new Date(year, month, 0).getDate();
    if (day > daysInMonth) return `${parts[1]}/${year} only has ${daysInMonth} days. Day "${parts[0]}" is invalid.`;
    if (year < currentYear || year > currentYear + 2)
      return `Year must be ${currentYear}–${currentYear + 2}. You entered "${year}".`;
    return "";
  };

  // ── Field change handlers ──────────────────────────────────────────────────
  const handleField = (key, value) => {
    setCform(prev => ({ ...prev, [key]: value }));
    // Validate on change only if field was already touched
    if (errors[key] !== null) {
      const err =
        key === "name"  ? validateName(value)  :
        key === "phone" ? validatePhone(value) :
        key === "email" ? validateEmail(value) : "";
      setErrors(prev => ({ ...prev, [key]: err }));
    }
  };

  const handleBlur = (key, value) => {
    const err =
      key === "name"      ? validateName(value)     :
      key === "phone"     ? validatePhone(value)    :
      key === "email"     ? validateEmail(value)    :
      key === "eventDate" ? validateDate(value)     : "";
    setErrors(prev => ({ ...prev, [key]: err }));
  };

  // ── Is the form submittable? ───────────────────────────────────────────────
  const nameOk  = validateName(cform.name) === "";
  const phoneOk = validatePhone(cform.phone) === "";
  const emailOk = validateEmail(cform.email) === "";
  const dateOk  = validateDate(cform.eventDate) === "";
  const canSubmit = nameOk && phoneOk && emailOk && dateOk;

  const handleSend = async () => {
    // Touch all required fields to reveal any remaining errors
    setErrors({
      name:      validateName(cform.name),
      phone:     validatePhone(cform.phone),
      email:     validateEmail(cform.email),
      eventDate: validateDate(cform.eventDate),
    });
    if (!canSubmit) return;

    // Convert DD/MM/YYYY → YYYY-MM-DD (Java LocalDate / @JsonFormat expects ISO)
    let formattedDate = null;
    if (cform.eventDate && cform.eventDate.length === 10) {
      const [dd, mm, yyyy] = cform.eventDate.split("/");
      formattedDate = `${yyyy}-${mm}-${dd}`;
    }

    // Send null for empty optional fields so backend doesn't reject empty strings
    const payload = {
      name:      cform.name.trim(),
      phone:     cform.phone.trim(),
      email:     cform.email.trim()    || null,
      eventType: cform.eventType       || null,
      eventDate: formattedDate,
      location:  cform.location.trim() || null,
      message:   cform.message.trim()  || null,
    };

    console.log("Booking payload →", payload);

    try {
      const response = await fetch(`${API}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSent(true);
        setTimeout(() => setSent(false), 4000);
        setCform({ name: "", phone: "", email: "", eventType: "", eventDate: "", location: "", message: "" });
        setErrors({ name: null, phone: null, email: null, eventDate: null });
      } else {
        const errText = await response.text();
        console.error("Backend error response:", errText);
        alert(`Submission failed (${response.status}). Server said: ${errText || "Unknown error."}`);
      }
    } catch (error) {
      console.error("Network error:", error);
      alert("Failed to submit enquiry. Check your connection.");
    }
  };

  // ── Styles ────────────────────────────────────────────────────────────────
  const baseInput = {
    width: "100%", borderRadius: 10, padding: "11px 14px", fontSize: 14,
    fontFamily: "Georgia, serif", marginTop: 6, outline: "none",
    boxSizing: "border-box", background: "rgba(255,255,255,0.07)",
    color: C.white, lineHeight: 1.5, transition: "border 0.2s",
  };
  const getInputStyle = (key) => ({
    ...baseInput,
    border: errors[key]
      ? "1.5px solid #f87171"
      : errors[key] === ""
        ? "1.5px solid #4ade80"
        : "1px solid rgba(201,151,47,0.25)",
  });
  const numericBase = {
    ...baseInput,
    fontFamily: "'DM Mono', 'Roboto Mono', 'Courier New', monospace",
    letterSpacing: "0.03em",
    fontVariantNumeric: "tabular-nums",
  };
  const getNumericStyle = (key) => ({
    ...numericBase,
    border: errors[key]
      ? "1.5px solid #f87171"
      : errors[key] === ""
        ? "1.5px solid #4ade80"
        : "1px solid rgba(201,151,47,0.25)",
  });

  // Reusable error bubble component
  const ErrorBubble = ({ message, onClear }) => (
    <div style={{
      position: "absolute", top: "calc(100% + 8px)", left: 0, right: 0, zIndex: 60,
      background: "#2d0a0a", border: "1.5px solid #f87171", borderRadius: 10,
      padding: "10px 14px 10px 12px", display: "flex", alignItems: "flex-start",
      gap: 8, boxShadow: "0 8px 24px rgba(0,0,0,0.55)",
    }}>
      <div style={{
        position: "absolute", top: -7, left: 16, width: 12, height: 12,
        background: "#2d0a0a", border: "1.5px solid #f87171",
        borderBottom: "none", borderRight: "none", transform: "rotate(45deg)",
      }} />
      <span style={{ fontSize: 14, flexShrink: 0, marginTop: 1 }}>⚠️</span>
      <div style={{ flex: 1, color: "#fecaca", fontSize: 12, fontFamily: "Georgia, serif", lineHeight: 1.5 }}>
        {message}
      </div>
      {onClear && (
        <button onClick={onClear}
          style={{ background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: 16, padding: 0, lineHeight: 1, flexShrink: 0 }}>
          ×
        </button>
      )}
    </div>
  );

  return (
    <section style={{ padding: isMobile ? "60px 4vw" : "80px 5vw", background: "linear-gradient(160deg, #1A0E06 0%, #2E1A0A 60%, #3D1F0D 100%)" }} id="contact">
      <div style={{ textAlign: "center", marginBottom: 50 }}>
        <p style={{ color: C.gold, fontFamily: "Georgia, serif", fontSize: 13, letterSpacing: 2, marginBottom: 10 }}>GET IN TOUCH</p>
        <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(28px, 4vw, 44px)", color: C.white, margin: 0 }}>Let's Plan Your Big Day</h2>
        <p style={{ color: "rgba(255,255,255,0.55)", fontFamily: "Georgia, serif", fontSize: 14, marginTop: 12 }}>Fill in the details and our team will call you within 2 hours</p>
      </div>

      <div style={{
        maxWidth: 1100, margin: "0 auto",
        display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        gap: isMobile ? 40 : 48, alignItems: "start",
      }}>
        {/* Contact info */}
        <div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {[
              { icon: "📍", title: "Our Office", detail: "No.7, 6th main road, Ellaiyamman Nagar, Korattur, Chennai – 600076" },
              { icon: "📞", title: "Call Us", detail: "+91 9941004450" },
              { icon: "✉️", title: "Email", detail: "mmclickss@gmail.com" },
              { icon: "⏰", title: "Working Hours", detail: "Mon – Sat: 9 AM – 7 PM  |  Sun: 10 AM – 4 PM" },
            ].map(c => (
              <div key={c.title} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(201,151,47,0.15)", border: "1px solid rgba(201,151,47,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{c.icon}</div>
                <div>
                  <div style={{ color: C.goldLight, fontSize: 12, letterSpacing: 1, fontFamily: "Georgia, serif", marginBottom: 3 }}>{c.title.toUpperCase()}</div>
                  <div style={{ color: "rgba(255,255,255,0.75)", fontFamily: "Georgia, serif", fontSize: 14, lineHeight: 1.6 }}>{c.detail}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 28, display: "flex", gap: 10, flexWrap: "wrap" }}>
            {SOCIAL_LINKS.map(s => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
                style={{ padding: "8px 16px", borderRadius: 30, border: "1px solid rgba(201,151,47,0.3)", color: "#F0C96E", fontSize: 12, fontFamily: "Georgia, serif", textDecoration: "none" }}>
                {s.name}
              </a>
            ))}
          </div>
        </div>

        {/* Booking form */}
        <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,151,47,0.25)", borderRadius: 20, padding: isMobile ? "24px 20px" : "36px" }}>
          <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, color: C.white, margin: "0 0 6px" }}>Quick Booking Enquiry</h3>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, fontFamily: "Georgia, serif", marginBottom: 22 }}>
            Fields marked <span style={{ color: "#f87171" }}>*</span> are required
          </p>

          {sent && (
            <div style={{ background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.4)", color: "#86efac", borderRadius: 10, padding: "12px 18px", marginBottom: 20, fontSize: 14, fontFamily: "Georgia, serif" }}>
              ✓ Thanks! We'll call you within 2 hours.
            </div>
          )}

          {/* Row 1: Name + Phone */}
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 14 }}>

            {/* Full Name */}
            <div style={{ position: "relative" }}>
              <label style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", letterSpacing: 1 }}>
                FULL NAME <span style={{ color: "#f87171" }}>*</span>
              </label>
              <input
                type="text"
                value={cform.name}
                onChange={e => handleField("name", e.target.value)}
                onBlur={e => handleBlur("name", e.target.value)}
                placeholder="Your name"
                style={getInputStyle("name")}
              />
              {errors.name && <ErrorBubble message={errors.name} onClear={() => { setCform(p => ({ ...p, name: "" })); setErrors(p => ({ ...p, name: null })); }} />}
            </div>

            {/* Phone */}
            <div style={{ position: "relative" }}>
              <label style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", letterSpacing: 1 }}>
                PHONE <span style={{ color: "#f87171" }}>*</span>
              </label>
              <input
                type="text"
                value={cform.phone}
                onChange={e => {
                  // Block alphabets entirely — only allow digits, spaces, +, -
                  const cleaned = e.target.value.replace(/[a-zA-Z]/g, "");
                  handleField("phone", cleaned);
                }}
                onBlur={e => handleBlur("phone", e.target.value)}
                placeholder="10-digit mobile number"
                maxLength={10}
                inputMode="numeric"
                style={getNumericStyle("phone")}
              />
              {errors.phone && <ErrorBubble message={errors.phone} onClear={() => { setCform(p => ({ ...p, phone: "" })); setErrors(p => ({ ...p, phone: null })); }} />}
            </div>

            {/* Email */}
            <div style={{ position: "relative" }}>
              <label style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", letterSpacing: 1 }}>EMAIL</label>
              <input
                type="text"
                value={cform.email}
                onChange={e => handleField("email", e.target.value)}
                onBlur={e => handleBlur("email", e.target.value)}
                placeholder="your@email.com"
                style={getInputStyle("email")}
              />
              {errors.email && <ErrorBubble message={errors.email} onClear={() => { setCform(p => ({ ...p, email: "" })); setErrors(p => ({ ...p, email: null })); }} />}
            </div>

            {/* Event Date */}
            <div style={{ position: "relative" }}>
              <label style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", letterSpacing: 1 }}>EVENT DATE</label>
              <input
                type="text"
                value={cform.eventDate}
                onChange={e => {
                  const digits = e.target.value.replace(/\D/g, "").slice(0, 8);
                  let masked = digits;
                  if (digits.length > 2) masked = digits.slice(0, 2) + "/" + digits.slice(2);
                  if (digits.length > 4) masked = digits.slice(0, 2) + "/" + digits.slice(2, 4) + "/" + digits.slice(4, 8);
                  setCform(p => ({ ...p, eventDate: masked }));
                  // clear error while typing, validate on complete
                  if (errors.eventDate !== null) setErrors(p => ({ ...p, eventDate: null }));
                  if (masked.length === 10) setErrors(p => ({ ...p, eventDate: validateDate(masked) }));
                }}
                onBlur={e => handleBlur("eventDate", e.target.value)}
                placeholder="DD/MM/YYYY"
                maxLength={10}
                inputMode="numeric"
                style={{ ...getNumericStyle("eventDate"), letterSpacing: "0.08em" }}
              />
              {errors.eventDate && (
                <ErrorBubble
                  message={`${errors.eventDate} Accepted year range: ${new Date().getFullYear()}–${new Date().getFullYear() + 2}`}
                  onClear={() => { setCform(p => ({ ...p, eventDate: "" })); setErrors(p => ({ ...p, eventDate: null })); }}
                />
              )}
            </div>
          </div>

          {/* Event Type */}
          <div style={{ marginTop: 14 }}>
            <label style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", letterSpacing: 1 }}>EVENT TYPE</label>
            <select value={cform.eventType} onChange={e => setCform({ ...cform, eventType: e.target.value })}
              style={{ ...baseInput, marginTop: 6, background: "rgba(26,14,6,0.9)", color: cform.eventType ? C.white : "rgba(255,255,255,0.4)", border: "1px solid rgba(201,151,47,0.25)" }}>
              <option value="">Select event type…</option>
              {EVENTS.map(e => <option key={e.label} value={e.label}>{e.label}</option>)}
            </select>
          </div>

          {/* Location */}
          <div style={{ marginTop: 14 }}>
            <label style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", letterSpacing: 1 }}>LOCATION</label>
            <input value={cform.location} onChange={e => setCform({ ...cform, location: e.target.value })}
              placeholder="Event city / venue" style={{ ...baseInput, marginTop: 6, border: "1px solid rgba(201,151,47,0.25)" }} />
          </div>

          {/* Message */}
          <div style={{ marginTop: 14 }}>
            <label style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", letterSpacing: 1 }}>MESSAGE</label>
            <textarea value={cform.message} onChange={e => setCform({ ...cform, message: e.target.value })}
              placeholder="Any special requirements…" rows={3}
              style={{ ...baseInput, marginTop: 6, border: "1px solid rgba(201,151,47,0.25)", resize: "vertical" }} />
          </div>

          {/* Submit button — disabled until all valid */}
          <button
            onClick={handleSend}
            disabled={!canSubmit}
            title={!canSubmit ? "Please fix the errors above before submitting" : ""}
            style={{
              marginTop: 22, width: "100%", border: "none", borderRadius: 40,
              padding: "15px", fontSize: 15, fontWeight: 600,
              fontFamily: "Georgia, serif", letterSpacing: 0.5,
              cursor: canSubmit ? "pointer" : "not-allowed",
              background: canSubmit ? C.gold : "rgba(201,151,47,0.3)",
              color: canSubmit ? C.white : "rgba(255,255,255,0.35)",
              transition: "all 0.25s",
            }}>
            {canSubmit ? "Send Enquiry ✦" : "Complete the form to submit"}
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Live Feedback ─────────────────────────────────────────────────────────────
function LiveFeedback() {
  const [reviews, setReviews] = useState([]);
  const isMobile = useWindowWidth() < 768;

  useEffect(() => {
    fetch(`${API}/api/reviews`)
      .then(res => res.json())
      .then(data => setReviews(data))
      .catch(err => console.error(err));
  }, []);

  const [form, setForm] = useState({ name: "", event: "", rating: 5, text: "" });
  const [submitted, setSubmitted] = useState(false);

  const submit = async () => {
    if (!form.name.trim() || !form.text.trim()) return;
    try {
      const response = await fetch(`${API}/api/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const savedReview = await response.json();
      setReviews([savedReview, ...reviews]);
      setForm({ name: "", event: "", rating: 5, text: "" });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error(error);
    }
  };

  const inputStyle = {
    width: "100%", borderRadius: 10, border: "1px solid " + C.border,
    padding: "11px 14px", fontSize: 14, fontFamily: "Georgia, serif",
    marginTop: 6, outline: "none", boxSizing: "border-box", background: C.cream,
  };

  return (
    <section style={{ padding: isMobile ? "60px 4vw" : "80px 5vw", background: C.cream }} id="reviews">
      <div style={{ textAlign: "center", marginBottom: 50 }}>
        <p style={{ color: C.gold, fontFamily: "Georgia, serif", fontSize: 13, letterSpacing: 2, marginBottom: 10 }}>LIVE TESTIMONIALS</p>
        <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(28px, 4vw, 42px)", color: C.charcoal, margin: 0 }}>What Our Clients Say</h2>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 12, color: C.muted, fontSize: 14, fontFamily: "Georgia, serif" }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 0 3px rgba(34,197,94,0.25)", display: "inline-block" }} />
          Live — updates in real time
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Reviews grid */}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(280px, 1fr))", gap: 20, marginBottom: 48 }}>
          {reviews
            .sort((a, b) => b.id - a.id)
            .slice(0, 3)
            .map((r, i) => (
              <div key={i} style={{ background: C.white, borderRadius: 16, border: "1px solid " + C.border, padding: "24px", position: "relative" }}>
                {r.date === "Just now" && (
                  <div style={{ position: "absolute", top: 14, right: 14, background: "#dcfce7", color: "#15803d", fontSize: 11, padding: "3px 10px", borderRadius: 20, fontWeight: 600 }}>New ✓</div>
                )}
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <Avatar initials={r.name?.split(" ").map(w => w[0]).join("").substring(0, 2).toUpperCase()} />
                  <div>
                    <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: 15, color: C.charcoal }}>{r.name}</div>
                    <div style={{ fontSize: 12, color: C.muted }}>{r.event}</div>
                  </div>
                </div>
                <Stars count={r.rating} />
                <p style={{ fontFamily: "Georgia, serif", fontSize: 14, color: C.muted, lineHeight: 1.7, margin: "10px 0 12px" }}>"{r.text}"</p>
                <div style={{ fontSize: 12, color: "#aaa" }}>Recently Added</div>
              </div>
            ))}
        </div>

        {/* Review form */}
        <div style={{ background: C.white, borderRadius: 20, border: "1px solid " + C.border, padding: isMobile ? "24px 20px" : "36px", maxWidth: 640, margin: "0 auto" }} id="book">
          <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, color: C.charcoal, marginBottom: 6 }}>Share Your Experience</h3>
          <p style={{ color: C.muted, fontSize: 14, marginBottom: 24, fontFamily: "Georgia, serif" }}>Your review goes live instantly</p>
          {submitted && (
            <div style={{ background: "#dcfce7", color: "#15803d", borderRadius: 10, padding: "12px 18px", marginBottom: 20, fontSize: 14, fontFamily: "Georgia, serif" }}>✓ Thank you! Your review is now live.</div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 12, color: C.muted, letterSpacing: 1 }}>YOUR NAME *</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Priya Sharma" style={inputStyle} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: C.muted, letterSpacing: 1 }}>EVENT TYPE</label>
              <input value={form.event} onChange={e => setForm({ ...form, event: e.target.value })} placeholder="e.g. Wedding · Chennai" style={inputStyle} />
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, color: C.muted, letterSpacing: 1 }}>RATING</label>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              {[1, 2, 3, 4, 5].map(n => (
                <button key={n} onClick={() => setForm({ ...form, rating: n })}
                  style={{ fontSize: 28, background: "none", border: "none", cursor: "pointer", opacity: n <= form.rating ? 1 : 0.3, transition: "opacity 0.15s", color: C.gold }}>★</button>
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: 12, color: C.muted, letterSpacing: 1 }}>YOUR REVIEW *</label>
            <textarea value={form.text} onChange={e => setForm({ ...form, text: e.target.value })}
              placeholder="Tell us about your experience…" rows={4} style={{ ...inputStyle, resize: "vertical" }} />
          </div>
          <button onClick={submit}
            style={{ background: C.charcoal, color: C.white, border: "none", borderRadius: 40, padding: "14px 36px", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "Georgia, serif", letterSpacing: 0.5, width: isMobile ? "100%" : "auto" }}
            onMouseOver={e => { e.target.style.background = C.gold; }}
            onMouseOut={e => { e.target.style.background = C.charcoal; }}>
            Submit Review ✦
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const isMobile = useWindowWidth() < 768;
  return (
    <footer style={{ background: C.charcoal, color: "rgba(255,255,255,0.55)", padding: isMobile ? "40px 4vw 28px" : "48px 5vw 32px", fontFamily: "Georgia, serif" }}>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(auto-fit, minmax(200px, 1fr))", gap: isMobile ? 28 : 36, maxWidth: 1100, margin: "0 auto 40px" }}>
        <div style={{ gridColumn: isMobile ? "span 2" : "auto" }}>
          <div style={{ fontSize: 18, marginBottom: 8 }}><span style={{ color: C.white, fontWeight: 700 }}>MMClicks</span></div>
          <p style={{ fontSize: 13, lineHeight: 1.7, maxWidth: 220 }}>Tamil Nadu's most trusted event photography and planning platform.</p>
        </div>
        {[
          { title: "Services", links: ["Photography", "Videography", "Decoration", "Catering"] },
          { title: "Events", links: ["Weddings", "Birthdays", "Portraits", "Corporate"] },
          { title: "Company", links: ["About Us", "Contact", "Privacy Policy", "Terms"] },
        ].map(col => (
          <div key={col.title}>
            <div style={{ color: C.goldLight, fontSize: 12, letterSpacing: 1.5, marginBottom: 14 }}>{col.title.toUpperCase()}</div>
            {col.links.map(l => {
              const scrollMap = {
                Photography: "services", Videography: "services", Decoration: "services", Catering: "services",
                Weddings: "services", Birthdays: "services", Portraits: "services", Corporate: "services",
                Contact: "contact", "About Us": "contact", "Privacy Policy": null, Terms: null,
              };
              const targetId = scrollMap[l];
              return (
                <div key={l}
                  style={{ fontSize: 13, marginBottom: 8, cursor: targetId ? "pointer" : "default" }}
                  onClick={() => { if (targetId) { const el = document.getElementById(targetId); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); } }}
                  onMouseOver={e => { e.target.style.color = C.white; }}
                  onMouseOut={e => { e.target.style.color = "rgba(255,255,255,0.55)"; }}>
                  {l}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, textAlign: "center", fontSize: 13 }}>
        Copyright © 2025 MM Clicks - All Rights Reserved.
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [path] = useState(window.location.pathname);
  const [adminAuthed, setAdminAuthed] = useState(
    sessionStorage.getItem("mmclicks_admin_auth") === "true"
  );

  if (path === "/admin") {
    if (!adminAuthed) return <AdminLogin onLogin={() => setAdminAuthed(true)} />;
    return <AdminDashboard />;
  }

  return (
    <div style={{ fontFamily: "Georgia, serif" }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <Navbar />
      <Hero />
      <EventsGrid />
      <Gallery />
      <LiveFeedback />
      <Contact />
      <Footer />
    </div>
  );
}