import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ── Step Indicator ────────────────────────────────────────────────────────────
function StepBar({ step }) {
  const steps = ["Shipment Details", "Contact Info", "Review & Confirm"];
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2.5rem" }}>
      {steps.map((label, i) => {
        const num = i + 1;
        const done = step > num;
        const active = step === num;
        return (
          <div key={label} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
              <div
                style={{
                  width: "38px", height: "38px", borderRadius: "50%",
                  background: done ? "#0a1628" : active ? "#f59e0b" : "#e5e7eb",
                  color: done ? "#f59e0b" : active ? "#0a1628" : "#9ca3af",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 800, fontSize: "15px",
                  border: active ? "2px solid #f59e0b" : done ? "2px solid #0a1628" : "2px solid #e5e7eb",
                  transition: "all 0.3s",
                }}
              >
                {done ? "✓" : num}
              </div>
              <span style={{ fontSize: "11px", fontWeight: 600, color: active ? "#f59e0b" : done ? "#0a1628" : "#9ca3af", whiteSpace: "nowrap" }}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div style={{ width: "80px", height: "2px", background: done ? "#0a1628" : "#e5e7eb", margin: "0 10px", marginBottom: "22px", transition: "background 0.3s" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Field Components ──────────────────────────────────────────────────────────
function Field({ label, required, error, children }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>
        {label} {required && <span style={{ color: "#ef4444" }}>*</span>}
      </label>
      {children}
      {error && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px", margin: "4px 0 0" }}>{error}</p>}
    </div>
  );
}

const inputStyle = (hasError) => ({
  width: "100%", padding: "10px 14px", fontSize: "14px",
  border: `1.5px solid ${hasError ? "#ef4444" : "#d1d5db"}`,
  borderRadius: "8px", outline: "none", background: "#fff",
  color: "#111", boxSizing: "border-box", transition: "border-color 0.2s",
  height: "42px",
});

const selectStyle = (hasError) => ({
  ...inputStyle(hasError), cursor: "pointer", appearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center",
  paddingRight: "36px",
});

// ── Step 1: Shipment Details ──────────────────────────────────────────────────
function Step1({ data, setData, errors }) {
  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));
  return (
    <div>
      <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#0a1628", marginBottom: "6px" }}>Shipment Details</h3>
      <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "1.75rem" }}>Tell us about what you're shipping and where.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <Field label="From City" required error={errors.from}>
          <input style={inputStyle(errors.from)} type="text" placeholder="e.g. Mumbai" value={data.from} onChange={set("from")} />
        </Field>
        <Field label="To City" required error={errors.to}>
          <input style={inputStyle(errors.to)} type="text" placeholder="e.g. Delhi" value={data.to} onChange={set("to")} />
        </Field>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <Field label="Pickup Date" required error={errors.date}>
          <input style={inputStyle(errors.date)} type="date" value={data.date} onChange={set("date")} />
        </Field>
        <Field label="Delivery Type" required error={errors.deliveryType}>
          <select style={selectStyle(errors.deliveryType)} value={data.deliveryType} onChange={set("deliveryType")}>
            <option value="">Select type</option>
            <option>Standard (3–5 days)</option>
            <option>Express (1–2 days)</option>
            <option>Same Day</option>
            <option>Overnight</option>
          </select>
        </Field>
      </div>

      <Field label="Service Type" required error={errors.service}>
        <select style={selectStyle(errors.service)} value={data.service} onChange={set("service")}>
          <option value="">Select service</option>
          <option>Road Freight</option>
          <option>Air Cargo</option>
          <option>Sea Freight</option>
          <option>Warehousing</option>
          <option>Last Mile Delivery</option>
          <option>Household Shifting</option>
          <option>Car Carrier</option>
          <option>Supply Chain</option>
        </select>
      </Field>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <Field label="Cargo Type" required error={errors.cargo}>
          <select style={selectStyle(errors.cargo)} value={data.cargo} onChange={set("cargo")}>
            <option value="">Select cargo</option>
            <option>General Goods</option>
            <option>Refrigerated / Perishable</option>
            <option>Heavy Machinery</option>
            <option>Hazardous Materials</option>
            <option>Furniture</option>
            <option>Electronics</option>
            <option>Pharmaceuticals</option>
            <option>Automobiles</option>
          </select>
        </Field>
        <Field label="Approximate Weight (kg)" required error={errors.weight}>
          <input style={inputStyle(errors.weight)} type="number" placeholder="e.g. 500" value={data.weight} onChange={set("weight")} min="1" />
        </Field>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
        <Field label="Length (cm)">
          <input style={inputStyle(false)} type="number" placeholder="L" value={data.length} onChange={set("length")} min="0" />
        </Field>
        <Field label="Width (cm)">
          <input style={inputStyle(false)} type="number" placeholder="W" value={data.width} onChange={set("width")} min="0" />
        </Field>
        <Field label="Height (cm)">
          <input style={inputStyle(false)} type="number" placeholder="H" value={data.height} onChange={set("height")} min="0" />
        </Field>
      </div>

      <Field label="Special Instructions">
        <textarea
          placeholder="Fragile items, hazardous material handling, temperature requirements…"
          value={data.notes}
          onChange={set("notes")}
          rows={3}
          style={{
            width: "100%", padding: "10px 14px", fontSize: "14px",
            border: "1.5px solid #d1d5db", borderRadius: "8px", outline: "none",
            resize: "vertical", fontFamily: "inherit", color: "#111", boxSizing: "border-box",
          }}
        />
      </Field>
    </div>
  );
}

// ── Step 2: Contact Info ──────────────────────────────────────────────────────
function Step2({ data, setData, errors }) {
  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));
  return (
    <div>
      <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#0a1628", marginBottom: "6px" }}>Contact Information</h3>
      <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "1.75rem" }}>We'll send the quote to your email and keep you updated.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <Field label="First Name" required error={errors.firstName}>
          <input style={inputStyle(errors.firstName)} type="text" placeholder="Rahul" value={data.firstName} onChange={set("firstName")} />
        </Field>
        <Field label="Last Name" required error={errors.lastName}>
          <input style={inputStyle(errors.lastName)} type="text" placeholder="Sharma" value={data.lastName} onChange={set("lastName")} />
        </Field>
      </div>

      <Field label="Email Address" required error={errors.email}>
        <input style={inputStyle(errors.email)} type="email" placeholder="rahul@company.com" value={data.email} onChange={set("email")} />
      </Field>

      <Field label="Mobile Number" required error={errors.mobile}>
        <input style={inputStyle(errors.mobile)} type="tel" placeholder="+91 98765 43210" value={data.mobile} onChange={set("mobile")} />
      </Field>

      <Field label="Company Name" error={errors.company}>
        <input style={inputStyle(false)} type="text" placeholder="Your company (optional)" value={data.company} onChange={set("company")} />
      </Field>

      <Field label="GST Number">
        <input style={inputStyle(false)} type="text" placeholder="22AAAAA0000A1Z5 (optional)" value={data.gst} onChange={set("gst")} />
      </Field>

      <Field label="How did you hear about us?">
        <select style={selectStyle(false)} value={data.source} onChange={set("source")}>
          <option value="">Select source</option>
          <option>Google Search</option>
          <option>Social Media</option>
          <option>Word of Mouth</option>
          <option>Advertisement</option>
          <option>Other</option>
        </select>
      </Field>

      {/* Insurance checkbox */}
      <div
        onClick={() => setData((d) => ({ ...d, insurance: !d.insurance }))}
        style={{
          display: "flex", alignItems: "flex-start", gap: "12px",
          background: data.insurance ? "#fef3c7" : "#f9fafb",
          border: `1.5px solid ${data.insurance ? "#f59e0b" : "#e5e7eb"}`,
          borderRadius: "10px", padding: "14px 16px", cursor: "pointer",
          marginBottom: "18px", transition: "all 0.2s",
        }}
      >
        <div
          style={{
            width: "20px", height: "20px", borderRadius: "4px", flexShrink: 0,
            background: data.insurance ? "#f59e0b" : "#fff",
            border: `2px solid ${data.insurance ? "#f59e0b" : "#d1d5db"}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "12px", color: "#0a1628", fontWeight: 900, marginTop: "1px",
          }}
        >
          {data.insurance ? "✓" : ""}
        </div>
        <div>
          <p style={{ fontWeight: 700, fontSize: "14px", color: "#0a1628", margin: 0 }}>Add Cargo Insurance</p>
          <p style={{ fontSize: "12px", color: "#6b7280", margin: "3px 0 0" }}>Cover your shipment up to ₹50 lakh at just 0.5% of cargo value.</p>
        </div>
      </div>
    </div>
  );
}

// ── Step 3: Review ────────────────────────────────────────────────────────────
function Step3({ shipment, contact }) {
  const rows = [
    ["From → To", `${shipment.from} → ${shipment.to}`],
    ["Pickup Date", shipment.date],
    ["Service", shipment.service],
    ["Delivery Type", shipment.deliveryType],
    ["Cargo Type", shipment.cargo],
    ["Weight", shipment.weight ? `${shipment.weight} kg` : "—"],
    ["Dimensions", shipment.length ? `${shipment.length} × ${shipment.width} × ${shipment.height} cm` : "—"],
    ["Insurance", contact.insurance ? "Yes (+0.5%)" : "No"],
    ["Notes", shipment.notes || "—"],
  ];
  const contactRows = [
    ["Name", `${contact.firstName} ${contact.lastName}`],
    ["Email", contact.email],
    ["Mobile", contact.mobile],
    ["Company", contact.company || "—"],
  ];

  const rowStyle = { display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid #f3f4f6", fontSize: "14px" };

  return (
    <div>
      <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#0a1628", marginBottom: "6px" }}>Review Your Quote</h3>
      <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "1.75rem" }}>Please verify all details before submitting.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
        {/* Shipment summary */}
        <div style={{ background: "#f8fafc", border: "1px solid #e5e7eb", borderRadius: "12px", padding: "1.25rem" }}>
          <p style={{ fontWeight: 800, fontSize: "14px", color: "#0a1628", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
            🚛 Shipment Details
          </p>
          {rows.map(([k, v]) => (
            <div key={k} style={rowStyle}>
              <span style={{ color: "#6b7280", flexShrink: 0, marginRight: "12px" }}>{k}</span>
              <span style={{ fontWeight: 600, color: "#111", textAlign: "right" }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Contact summary */}
        <div style={{ background: "#f8fafc", border: "1px solid #e5e7eb", borderRadius: "12px", padding: "1.25rem" }}>
          <p style={{ fontWeight: 800, fontSize: "14px", color: "#0a1628", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
            👤 Contact Details
          </p>
          {contactRows.map(([k, v]) => (
            <div key={k} style={rowStyle}>
              <span style={{ color: "#6b7280", flexShrink: 0, marginRight: "12px" }}>{k}</span>
              <span style={{ fontWeight: 600, color: "#111", textAlign: "right" }}>{v}</span>
            </div>
          ))}

          {/* Estimated price box */}
          <div style={{ marginTop: "16px", background: "#0a1628", borderRadius: "10px", padding: "16px", textAlign: "center" }}>
            <p style={{ color: "#94a3b8", fontSize: "12px", margin: "0 0 6px" }}>ESTIMATED QUOTE RANGE</p>
            <p style={{ color: "#f59e0b", fontWeight: 900, fontSize: "24px", margin: 0 }}>₹4,200 – ₹6,800</p>
            <p style={{ color: "#64748b", fontSize: "11px", margin: "4px 0 0" }}>Final price after inspection</p>
          </div>
        </div>
      </div>

      <div style={{ background: "#fef3c7", border: "1px solid #fbbf24", borderRadius: "10px", padding: "12px 16px", fontSize: "13px", color: "#92400e" }}>
        ℹ️ A SwiftMove representative will contact you within <strong>60 minutes</strong> with your confirmed quote.
      </div>
    </div>
  );
}

// ── Success Screen ────────────────────────────────────────────────────────────
function SuccessScreen({ contact, onBack }) {
  return (
    <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
      <div style={{ fontSize: "72px", marginBottom: "16px" }}>🎉</div>
      <h2 style={{ fontSize: "26px", fontWeight: 900, color: "#0a1628", marginBottom: "10px" }}>
        Quote Request Submitted!
      </h2>
      <p style={{ fontSize: "15px", color: "#6b7280", maxWidth: "420px", margin: "0 auto 2rem", lineHeight: 1.7 }}>
        Thank you, <strong>{contact.firstName}</strong>! We've received your request and will email a detailed quote to{" "}
        <strong>{contact.email}</strong> within 60 minutes.
      </p>

      <div style={{ display: "flex", gap: "24px", justifyContent: "center", flexWrap: "wrap", marginBottom: "2.5rem" }}>
        {[["📧", "Check your inbox", "Quote sent to your email"],
          ["📞", "Expect a call", "Within 60 minutes"],
          ["📦", "Track anytime", "Via our portal"]].map(([icon, title, sub]) => (
          <div key={title} style={{ background: "#f8fafc", border: "1px solid #e5e7eb", borderRadius: "12px", padding: "1.25rem 1.5rem", minWidth: "140px" }}>
            <div style={{ fontSize: "28px", marginBottom: "8px" }}>{icon}</div>
            <p style={{ fontWeight: 700, fontSize: "14px", color: "#0a1628", margin: 0 }}>{title}</p>
            <p style={{ fontSize: "12px", color: "#6b7280", margin: "4px 0 0" }}>{sub}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
        <button
          onClick={onBack}
          style={{
            background: "#f59e0b", color: "#0a1628", border: "none", borderRadius: "8px",
            padding: "12px 28px", fontWeight: 800, fontSize: "14px", cursor: "pointer",
          }}
        >
          ← Back to Home
        </button>
        <button
          onClick={() => window.location.reload()}
          style={{
            background: "transparent", color: "#0a1628", border: "1.5px solid #d1d5db",
            borderRadius: "8px", padding: "12px 28px", fontWeight: 600, fontSize: "14px", cursor: "pointer",
          }}
        >
          Request Another Quote
        </button>
      </div>
    </div>
  );
}

// ── Main GetQuote Page ────────────────────────────────────────────────────────
export default function GetQuote() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const [shipment, setShipment] = useState({
    from: "", to: "", date: "", service: "", deliveryType: "",
    cargo: "", weight: "", length: "", width: "", height: "", notes: "",
  });

  const [contact, setContact] = useState({
    firstName: "", lastName: "", email: "", mobile: "",
    company: "", gst: "", source: "", insurance: false,
  });

  const validateStep1 = () => {
    const e = {};
    if (!shipment.from.trim()) e.from = "Origin city is required";
    if (!shipment.to.trim()) e.to = "Destination city is required";
    if (!shipment.date) e.date = "Pickup date is required";
    if (!shipment.service) e.service = "Service type is required";
    if (!shipment.deliveryType) e.deliveryType = "Delivery type is required";
    if (!shipment.cargo) e.cargo = "Cargo type is required";
    if (!shipment.weight) e.weight = "Weight is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e = {};
    if (!contact.firstName.trim()) e.firstName = "First name is required";
    if (!contact.lastName.trim()) e.lastName = "Last name is required";
    if (!contact.email.trim() || !/\S+@\S+\.\S+/.test(contact.email)) e.email = "Valid email is required";
    if (!contact.mobile.trim() || contact.mobile.length < 10) e.mobile = "Valid mobile number is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setErrors({});
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => s - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = () => {
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", minHeight: "100vh", background: "#f8fafc" }}>

      {/* Top bar */}
      <div style={{ background: "#0a1628", padding: "0 1.5rem", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 16px rgba(0,0,0,0.25)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <span style={{ fontSize: "24px" }}>🚛</span>
          <span style={{ fontWeight: 800, fontSize: "18px", color: "#fff" }}>
            Swift<span style={{ color: "#f59e0b" }}>Move</span>
          </span>
        </div>
        <button
          onClick={() => navigate("/")}
          style={{
            background: "transparent", border: "1px solid rgba(255,255,255,0.25)",
            color: "#e2e8f0", padding: "7px 16px", borderRadius: "6px",
            fontSize: "13px", fontWeight: 500, cursor: "pointer",
          }}
        >
          ← Back to Home
        </button>
      </div>

      {/* Page hero strip */}
      {!submitted && (
        <div style={{
          background: "linear-gradient(135deg, #0a1628 0%, #1e3a5f 100%)",
          padding: "2.5rem 1.5rem", textAlign: "center",
        }}>
          <p style={{ color: "#f59e0b", fontWeight: 700, fontSize: "12px", letterSpacing: "1.5px", marginBottom: "8px" }}>
            INSTANT QUOTE
          </p>
          <h1 style={{ color: "#fff", fontWeight: 900, fontSize: "clamp(1.6rem, 4vw, 2.4rem)", margin: "0 0 8px" }}>
            Get Your Shipping Quote
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "14px", margin: 0 }}>
            Fill in the details below — we'll respond within 60 minutes.
          </p>
        </div>
      )}

      {/* Main card */}
      <div style={{ maxWidth: submitted ? "600px" : "860px", margin: "2.5rem auto", padding: "0 1rem 4rem" }}>
        <div style={{
          background: "#fff", borderRadius: "16px",
          border: "1px solid #e5e7eb", padding: "2.5rem",
          boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
        }}>
          {submitted ? (
            <SuccessScreen contact={contact} onBack={() => navigate("/")} />
          ) : (
            <>
              <StepBar step={step} />

              {step === 1 && <Step1 data={shipment} setData={setShipment} errors={errors} />}
              {step === 2 && <Step2 data={contact} setData={setContact} errors={errors} />}
              {step === 3 && <Step3 shipment={shipment} contact={contact} />}

              {/* Navigation buttons */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid #f3f4f6" }}>
                <button
                  onClick={step === 1 ? () => navigate("/") : handleBack}
                  style={{
                    background: "transparent", border: "1.5px solid #d1d5db",
                    color: "#374151", padding: "11px 24px", borderRadius: "8px",
                    fontSize: "14px", fontWeight: 600, cursor: "pointer",
                  }}
                >
                  {step === 1 ? "← Cancel" : "← Back"}
                </button>

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "13px", color: "#9ca3af" }}>Step {step} of 3</span>
                  {step < 3 ? (
                    <button
                      onClick={handleNext}
                      style={{
                        background: "#f59e0b", color: "#0a1628", border: "none",
                        borderRadius: "8px", padding: "11px 28px", fontWeight: 800,
                        fontSize: "14px", cursor: "pointer", boxShadow: "0 2px 12px rgba(245,158,11,0.35)",
                      }}
                    >
                      Next Step →
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      style={{
                        background: "#0a1628", color: "#fff", border: "none",
                        borderRadius: "8px", padding: "11px 28px", fontWeight: 800,
                        fontSize: "14px", cursor: "pointer", boxShadow: "0 2px 12px rgba(10,22,40,0.3)",
                      }}
                    >
                      Submit Quote Request ✓
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Trust badges */}
        {!submitted && (
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", marginTop: "1.5rem" }}>
            {["🔒 Secure & Confidential", "⚡ 60-min Response", "📋 No Hidden Charges", "🎧 24/7 Support"].map((b) => (
              <span key={b} style={{ fontSize: "12px", color: "#6b7280", fontWeight: 500, background: "#fff", border: "1px solid #e5e7eb", borderRadius: "20px", padding: "5px 14px" }}>
                {b}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}