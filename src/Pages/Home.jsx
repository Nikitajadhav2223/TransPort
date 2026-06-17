// import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";

// // ── Navbar ──────────────────────────────────────────────────────────────────
// function Navbar() {
//   const [offcanvasOpen, setOffcanvasOpen] = useState(false);
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [scrolled, setScrolled] = useState(false);
//   const dropdownRef = useRef(null);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => {
//     const handleOutside = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target))
//         setDropdownOpen(false);
//     };
//     document.addEventListener("mousedown", handleOutside);
//     return () => document.removeEventListener("mousedown", handleOutside);
//   }, []);

//   useEffect(() => {
//     document.body.style.overflow = offcanvasOpen ? "hidden" : "";
//     return () => (document.body.style.overflow = "");
//   }, [offcanvasOpen]);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     alert(`Searching: ${searchQuery}`);
//   };

//   return (
//     <>
//       <nav
//         style={{
//           position: "fixed",
//           top: 0,
//           left: 0,
//           right: 0,
//           zIndex: 1030,
//           background: scrolled ? "#0a1628" : "transparent",
//           transition: "background 0.4s ease, box-shadow 0.4s ease",
//           boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.3)" : "none",
//           padding: "0 1.5rem",
//           height: "68px",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "space-between",
//         }}
//       >
//         {/* Brand */}
//         <a
//           href="#"
//           style={{
//             textDecoration: "none",
//             display: "flex",
//             alignItems: "center",
//             gap: "10px",
//           }}
//         >
//           <span style={{ fontSize: "28px" }}>🚛</span>
//           <span
//             style={{
//               fontFamily: "'Segoe UI', sans-serif",
//               fontWeight: 800,
//               fontSize: "20px",
//               color: "#fff",
//               letterSpacing: "-0.3px",
//             }}
//           >
//             Swift<span style={{ color: "#f59e0b" }}>Move</span>
//           </span>
//         </a>

//         {/* Desktop nav links */}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: "28px",
//           }}
//           className="d-none d-lg-flex"
//         >
//           {["Home", "Services", "Fleet", "Tracking", "Contact"].map((item) => (
//             <a
//               key={item}
//               href="#"
//               style={{
//                 color: "#e2e8f0",
//                 textDecoration: "none",
//                 fontSize: "14px",
//                 fontWeight: 500,
//                 transition: "color 0.2s",
//               }}
//               onMouseEnter={(e) => (e.target.style.color = "#f59e0b")}
//               onMouseLeave={(e) => (e.target.style.color = "#e2e8f0")}
//             >
//               {item}
//             </a>
//           ))}
//          <NavLink
//   to="/register"
//   style={{
//     background: "#f59e0b",
//     color: "#0a1628",
//     padding: "8px 20px",
//     borderRadius: "6px",
//     textDecoration: "none",
//     fontSize: "14px",
//     fontWeight: 700,
//     transition: "background 0.2s",
//   }}
//   onMouseEnter={(e) => (e.target.style.background = "#d97706")}
//   onMouseLeave={(e) => (e.target.style.background = "#f59e0b")}
// >
//   SignUp/Login
// </NavLink>
//         </div>

//         {/* Hamburger */}
//         <button
//           onClick={() => setOffcanvasOpen(true)}
//           className="d-lg-none"
//           style={{
//             background: "transparent",
//             border: "1.5px solid rgba(255,255,255,0.4)",
//             borderRadius: "6px",
//             padding: "6px 10px",
//             cursor: "pointer",
//             color: "#fff",
//             fontSize: "18px",
//           }}
//           aria-label="Toggle navigation"
//         >
//           ☰
//         </button>
//       </nav>

//       {/* Backdrop */}
//       {offcanvasOpen && (
//         <div
//           onClick={() => setOffcanvasOpen(false)}
//           style={{
//             position: "fixed",
//             inset: 0,
//             background: "rgba(0,0,0,0.5)",
//             zIndex: 1040,
//           }}
//         />
//       )}

//       {/* Offcanvas */}
//       <div
//         style={{
//           position: "fixed",
//           top: 0,
//           right: 0,
//           height: "100%",
//           width: "280px",
//           background: "#0a1628",
//           zIndex: 1045,
//           transform: offcanvasOpen ? "translateX(0)" : "translateX(100%)",
//           transition: "transform 0.3s ease",
//           display: "flex",
//           flexDirection: "column",
//         }}
//       >
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             padding: "1.25rem 1.5rem",
//             borderBottom: "1px solid rgba(255,255,255,0.1)",
//           }}
//         >
//           <span style={{ color: "#fff", fontWeight: 700, fontSize: "18px" }}>
//             🚛 Swift<span style={{ color: "#f59e0b" }}>Move</span>
//           </span>
//           <button
//             onClick={() => setOffcanvasOpen(false)}
//             style={{
//               background: "transparent",
//               border: "none",
//               color: "#fff",
//               fontSize: "20px",
//               cursor: "pointer",
//             }}
//           >
//             ✕
//           </button>
//         </div>

//         <div style={{ padding: "1rem 1.5rem", flex: 1, overflowY: "auto" }}>
//           <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem" }}>
//             {["Home", "Services", "Fleet", "Tracking"].map((item) => (
//               <li key={item} style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
//                 <a
//                   href="#"
//                   onClick={() => setOffcanvasOpen(false)}
//                   style={{
//                     display: "block",
//                     padding: "13px 0",
//                     color: "#e2e8f0",
//                     textDecoration: "none",
//                     fontSize: "15px",
//                     fontWeight: 500,
//                   }}
//                 >
//                   {item}
//                 </a>
//               </li>
//             ))}

//             {/* Dropdown */}
//             <li ref={dropdownRef} style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
//               <button
//                 onClick={() => setDropdownOpen((p) => !p)}
//                 style={{
//                   width: "100%",
//                   background: "transparent",
//                   border: "none",
//                   color: "#e2e8f0",
//                   fontSize: "15px",
//                   fontWeight: 500,
//                   padding: "13px 0",
//                   textAlign: "left",
//                   cursor: "pointer",
//                   display: "flex",
//                   justifyContent: "space-between",
//                 }}
//               >
//                 Company {dropdownOpen ? "▲" : "▼"}
//               </button>
//               {dropdownOpen && (
//                 <ul style={{ listStyle: "none", padding: "0 0 8px 12px", margin: 0 }}>
//                   {["About Us", "Careers", "Press", "Contact"].map((d) => (
//                     <li key={d}>
//                       <a
//                         href="#"
//                         onClick={() => { setDropdownOpen(false); setOffcanvasOpen(false); }}
//                         style={{
//                           display: "block",
//                           padding: "8px 0",
//                           color: "#94a3b8",
//                           textDecoration: "none",
//                           fontSize: "14px",
//                         }}
//                       >
//                         {d}
//                       </a>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </li>
//           </ul>

//           <form onSubmit={handleSearch} style={{ display: "flex", gap: "8px" }}>
//             <input
//               type="search"
//               placeholder="Search..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               style={{
//                 flex: 1,
//                 padding: "8px 12px",
//                 borderRadius: "6px",
//                 border: "1px solid rgba(255,255,255,0.2)",
//                 background: "rgba(255,255,255,0.08)",
//                 color: "#fff",
//                 fontSize: "14px",
//                 outline: "none",
//               }}
//             />
//             <button
//               type="submit"
//               style={{
//                 background: "#f59e0b",
//                 border: "none",
//                 borderRadius: "6px",
//                 padding: "8px 14px",
//                 color: "#0a1628",
//                 fontWeight: 700,
//                 cursor: "pointer",
//                 fontSize: "14px",
//               }}
//             >
//               Go
//             </button>
//           </form>

//           <a
//             href="#booking"
//             onClick={() => setOffcanvasOpen(false)}
//             style={{
//               display: "block",
//               marginTop: "1.5rem",
//               background: "#f59e0b",
//               color: "#0a1628",
//               padding: "12px",
//               borderRadius: "8px",
//               textAlign: "center",
//               textDecoration: "none",
//               fontWeight: 700,
//               fontSize: "15px",
//             }}
//           >
//             Book a Shipment
//           </a>
//         </div>
//       </div>
//     </>
//   );
// }

// // ── Stat Card ────────────────────────────────────────────────────────────────
// function StatCard({ value, label, icon }) {
//   return (
//     <div
//       style={{
//         background: "rgba(255,255,255,0.07)",
//         border: "1px solid rgba(255,255,255,0.12)",
//         borderRadius: "12px",
//         padding: "1.5rem",
//         textAlign: "center",
//         flex: "1 1 150px",
//       }}
//     >
//       <div style={{ fontSize: "32px", marginBottom: "6px" }}>{icon}</div>
//       <div style={{ fontSize: "28px", fontWeight: 800, color: "#f59e0b" }}>{value}</div>
//       <div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "4px" }}>{label}</div>
//     </div>
//   );
// }

// // ── Service Card ─────────────────────────────────────────────────────────────
// function ServiceCard({ icon, title, desc }) {
//   const [hovered, setHovered] = useState(false);
//   return (
//     <div
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       style={{
//         background: hovered ? "#0a1628" : "#fff",
//         border: `2px solid ${hovered ? "#f59e0b" : "#e5e7eb"}`,
//         borderRadius: "14px",
//         padding: "2rem 1.5rem",
//         textAlign: "center",
//         transition: "all 0.25s ease",
//         cursor: "default",
//         flex: "1 1 220px",
//       }}
//     >
//       <div style={{ fontSize: "42px", marginBottom: "12px" }}>{icon}</div>
//       <h5
//         style={{
//           fontWeight: 700,
//           fontSize: "16px",
//           color: hovered ? "#f59e0b" : "#0a1628",
//           marginBottom: "8px",
//         }}
//       >
//         {title}
//       </h5>
//       <p style={{ fontSize: "13px", color: hovered ? "#94a3b8" : "#6b7280", margin: 0, lineHeight: 1.6 }}>
//         {desc}
//       </p>
//     </div>
//   );
// }

// // ── Booking Form ─────────────────────────────────────────────────────────────
// function BookingForm() {
//   const [form, setForm] = useState({ from: "", to: "", type: "", date: "" });
//   const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

//   const inputSt = {
//     width: "100%",
//     padding: "10px 14px",
//     borderRadius: "8px",
//     border: "1.5px solid #d1d5db",
//     fontSize: "14px",
//     outline: "none",
//     background: "#fff",
//   };

//   const handleBook = (e) => {
//     e.preventDefault();
//     if (!form.from || !form.to || !form.type || !form.date) {
//       alert("Please fill in all fields.");
//       return;
//     }
//     alert(`Booking confirmed!\nFrom: ${form.from}\nTo: ${form.to}\nType: ${form.type}\nDate: ${form.date}`);
//   };

//   return (
//     <form onSubmit={handleBook}>
//       <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
//         <div style={{ flex: "1 1 180px" }}>
//           <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>
//             From
//           </label>
//           <input style={inputSt} type="text" placeholder="Origin city" value={form.from} onChange={set("from")} />
//         </div>
//         <div style={{ flex: "1 1 180px" }}>
//           <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>
//             To
//           </label>
//           <input style={inputSt} type="text" placeholder="Destination city" value={form.to} onChange={set("to")} />
//         </div>
//         <div style={{ flex: "1 1 180px" }}>
//           <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>
//             Cargo type
//           </label>
//           <select style={inputSt} value={form.type} onChange={set("type")}>
//             <option value="">Select type</option>
//             <option>General Goods</option>
//             <option>Refrigerated</option>
//             <option>Heavy Machinery</option>
//             <option>Hazardous Materials</option>
//             <option>Furniture</option>
//           </select>
//         </div>
//         <div style={{ flex: "1 1 160px" }}>
//           <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>
//             Pickup date
//           </label>
//           <input style={inputSt} type="date" value={form.date} onChange={set("date")} />
//         </div>
//         <div style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end" }}>
//           <button
//             type="submit"
//             style={{
//               background: "#f59e0b",
//               color: "#0a1628",
//               border: "none",
//               borderRadius: "8px",
//               padding: "10px 28px",
//               fontWeight: 700,
//               fontSize: "14px",
//               cursor: "pointer",
//               height: "42px",
//               whiteSpace: "nowrap",
//             }}
//           >
//             Get Quote →
//           </button>
//         </div>
//       </div>
//     </form>
//   );
// }

// // ── Home Page ────────────────────────────────────────────────────────────────
// export default function Home() {
//   const services = [
//     { icon: "🚛", title: "Road Freight", desc: "Full-load and part-load trucking across all major routes with real-time tracking." },
//     { icon: "✈️", title: "Air Cargo", desc: "Express air freight for time-critical shipments to over 150 destinations." },
//     { icon: "🚢", title: "Sea Freight", desc: "Cost-effective FCL and LCL ocean shipping with port-to-door delivery." },
//     { icon: "🏭", title: "Warehousing", desc: "Secure, climate-controlled storage facilities with inventory management." },
//     { icon: "📦", title: "Last Mile", desc: "Fast, reliable last-mile delivery directly to your customer's doorstep." },
//     { icon: "🔗", title: "Supply Chain", desc: "End-to-end supply chain solutions designed around your business needs." },
//   ];

//   const testimonials = [
//     { name: "Anil Sharma", role: "Operations Head, TechMart", text: "SwiftMove cut our delivery times by 40%. Tracking is seamless and the team is always responsive.", avatar: "AS" },
//     { name: "Priya Mehta", role: "Founder, FreshBite Co.", text: "Our refrigerated goods arrive in perfect condition every single time. Exceptional cold-chain service.", avatar: "PM" },
//     { name: "Rahul Joshi", role: "Logistics Manager, BuildIt", text: "Handled our heavy machinery shipment with zero damage. Professional from pickup to delivery.", avatar: "RJ" },
//   ];

//   return (
//     <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", overflowX: "hidden" }}>
//       <Navbar />

//       {/* ── Hero ── */}
//       <section
//         style={{
//           minHeight: "100vh",
//           background: "linear-gradient(135deg, #0a1628 0%, #1e3a5f 60%, #0f2942 100%)",
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//           justifyContent: "center",
//           textAlign: "center",
//           padding: "7rem 1.5rem 4rem",
//           position: "relative",
//           overflow: "hidden",
//         }}
//       >
//         {/* Background road lines decorative */}
//         <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "repeating-linear-gradient(0deg, #fff 0px, #fff 2px, transparent 2px, transparent 60px), repeating-linear-gradient(90deg, #fff 0px, #fff 2px, transparent 2px, transparent 80px)", pointerEvents: "none" }} />

//         <span
//           style={{
//             display: "inline-block",
//             background: "rgba(245,158,11,0.15)",
//             color: "#f59e0b",
//             border: "1px solid rgba(245,158,11,0.3)",
//             borderRadius: "20px",
//             padding: "5px 16px",
//             fontSize: "13px",
//             fontWeight: 600,
//             marginBottom: "20px",
//             letterSpacing: "0.5px",
//           }}
//         >
//           🚀 India's Fastest Growing Logistics Network
//         </span>

//         <h1
//           style={{
//             fontSize: "clamp(2.2rem, 6vw, 4.2rem)",
//             fontWeight: 900,
//             color: "#fff",
//             lineHeight: 1.1,
//             marginBottom: "1.25rem",
//             maxWidth: "780px",
//           }}
//         >
//           Move Anything,{" "}
//           <span style={{ color: "#f59e0b" }}>Anywhere,</span>{" "}
//           Anytime
//         </h1>

//         <p
//           style={{
//             fontSize: "clamp(15px, 2vw, 18px)",
//             color: "#94a3b8",
//             maxWidth: "560px",
//             lineHeight: 1.7,
//             marginBottom: "2.5rem",
//           }}
//         >
//           From a single parcel to full container loads — SwiftMove delivers on time, every time, with live GPS tracking and dedicated support.
//         </p>

//         <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center", marginBottom: "4rem" }}>
//           <a
//             href="#booking"
//             style={{
//               background: "#f59e0b",
//               color: "#0a1628",
//               padding: "14px 32px",
//               borderRadius: "8px",
//               textDecoration: "none",
//               fontWeight: 800,
//               fontSize: "15px",
//             }}
//           >
//             Book a Shipment
//           </a>
//           <a
//             href="#services"
//             style={{
//               background: "transparent",
//               color: "#fff",
//               padding: "14px 32px",
//               borderRadius: "8px",
//               textDecoration: "none",
//               fontWeight: 600,
//               fontSize: "15px",
//               border: "1.5px solid rgba(255,255,255,0.3)",
//             }}
//           >
//             Our Services
//           </a>
//         </div>

//         {/* Stats */}
//         <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center", maxWidth: "700px" }}>
//           <StatCard value="12K+" label="Deliveries monthly" icon="📦" />
//           <StatCard value="98.6%" label="On-time rate" icon="⏱️" />
//           <StatCard value="340+" label="Cities covered" icon="🗺️" />
//           <StatCard value="24/7" label="Customer support" icon="🎧" />
//         </div>
//       </section>

//       {/* ── Booking Form ── */}
//       <section
//         id="booking"
//         style={{
//           background: "#f8fafc",
//           padding: "3rem 1.5rem",
//           borderBottom: "1px solid #e5e7eb",
//         }}
//       >
//         <div style={{ maxWidth: "960px", margin: "0 auto" }}>
//           <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#0a1628", marginBottom: "1.5rem" }}>
//             📋 Get an instant quote
//           </h2>
//           <div
//             style={{
//               background: "#fff",
//               borderRadius: "14px",
//               border: "1px solid #e5e7eb",
//               padding: "1.75rem",
//               boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
//             }}
//           >
//             <BookingForm />
//           </div>
//         </div>
//       </section>

//       {/* ── Services ── */}
//       <section id="services" style={{ padding: "5rem 1.5rem", background: "#fff" }}>
//         <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
//           <p style={{ textAlign: "center", color: "#f59e0b", fontWeight: 700, fontSize: "13px", letterSpacing: "1px", marginBottom: "8px" }}>
//             WHAT WE OFFER
//           </p>
//           <h2 style={{ textAlign: "center", fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, color: "#0a1628", marginBottom: "3rem" }}>
//             End-to-end transport solutions
//           </h2>
//           <div style={{ display: "flex", flexWrap: "wrap", gap: "18px", justifyContent: "center" }}>
//             {services.map((s) => (
//               <ServiceCard key={s.title} {...s} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── Why Us ── */}
//       <section style={{ background: "#0a1628", padding: "5rem 1.5rem" }}>
//         <div style={{ maxWidth: "1000px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "3rem", alignItems: "center" }}>
//           <div style={{ flex: "1 1 300px" }}>
//             <p style={{ color: "#f59e0b", fontWeight: 700, fontSize: "13px", letterSpacing: "1px", marginBottom: "10px" }}>WHY SWIFTMOVE</p>
//             <h2 style={{ color: "#fff", fontSize: "clamp(1.6rem, 4vw, 2.2rem)", fontWeight: 800, lineHeight: 1.2, marginBottom: "1.25rem" }}>
//               Built for businesses that can't afford delays
//             </h2>
//             <p style={{ color: "#94a3b8", fontSize: "15px", lineHeight: 1.7 }}>
//               We've built our network around reliability — GPS-tracked fleets, vetted drivers, and a support team that answers in under 60 seconds.
//             </p>
//           </div>
//           <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "16px" }}>
//             {[
//               ["🛰️", "Live GPS tracking", "Know exactly where your shipment is at every moment."],
//               ["🔒", "Cargo insurance", "All shipments covered up to ₹50 lakh as standard."],
//               ["📞", "60-second support", "Dedicated account manager, not a chatbot."],
//               ["♻️", "Green fleet", "30% of our fleet runs on CNG and EV — carbon-conscious logistics."],
//             ].map(([icon, title, desc]) => (
//               <div
//                 key={title}
//                 style={{
//                   display: "flex",
//                   gap: "14px",
//                   background: "rgba(255,255,255,0.05)",
//                   borderRadius: "10px",
//                   padding: "1rem 1.25rem",
//                   border: "1px solid rgba(255,255,255,0.08)",
//                 }}
//               >
//                 <span style={{ fontSize: "22px", flexShrink: 0 }}>{icon}</span>
//                 <div>
//                   <p style={{ color: "#fff", fontWeight: 700, fontSize: "14px", margin: "0 0 3px" }}>{title}</p>
//                   <p style={{ color: "#64748b", fontSize: "13px", margin: 0 }}>{desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── Testimonials ── */}
//       <section style={{ background: "#f8fafc", padding: "5rem 1.5rem" }}>
//         <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
//           <p style={{ textAlign: "center", color: "#f59e0b", fontWeight: 700, fontSize: "13px", letterSpacing: "1px", marginBottom: "8px" }}>
//             CUSTOMER STORIES
//           </p>
//           <h2 style={{ textAlign: "center", fontSize: "clamp(1.5rem, 4vw, 2.2rem)", fontWeight: 800, color: "#0a1628", marginBottom: "3rem" }}>
//             Trusted by 2,000+ businesses
//           </h2>
//           <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
//             {testimonials.map((t) => (
//               <div
//                 key={t.name}
//                 style={{
//                   background: "#fff",
//                   border: "1px solid #e5e7eb",
//                   borderRadius: "14px",
//                   padding: "1.75rem",
//                   flex: "1 1 260px",
//                   maxWidth: "320px",
//                   boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
//                 }}
//               >
//                 <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "14px" }}>
//                   <div
//                     style={{
//                       width: "42px",
//                       height: "42px",
//                       borderRadius: "50%",
//                       background: "#0a1628",
//                       color: "#f59e0b",
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       fontWeight: 800,
//                       fontSize: "14px",
//                       flexShrink: 0,
//                     }}
//                   >
//                     {t.avatar}
//                   </div>
//                   <div>
//                     <p style={{ fontWeight: 700, fontSize: "14px", margin: 0, color: "#0a1628" }}>{t.name}</p>
//                     <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>{t.role}</p>
//                   </div>
//                 </div>
//                 <p style={{ fontSize: "14px", color: "#374151", lineHeight: 1.65, margin: 0 }}>"{t.text}"</p>
//                 <div style={{ marginTop: "12px", color: "#f59e0b", fontSize: "14px" }}>★★★★★</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── CTA Banner ── */}
//       <section
//         style={{
//           background: "#f59e0b",
//           padding: "4rem 1.5rem",
//           textAlign: "center",
//         }}
//       >
//         <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 900, color: "#0a1628", marginBottom: "12px" }}>
//           Ready to ship smarter?
//         </h2>
//         <p style={{ color: "#78350f", fontSize: "16px", marginBottom: "2rem" }}>
//           Join thousands of businesses that trust SwiftMove for every delivery.
//         </p>
//         <a
//           href="#booking"
//           style={{
//             background: "#0a1628",
//             color: "#fff",
//             padding: "14px 36px",
//             borderRadius: "8px",
//             textDecoration: "none",
//             fontWeight: 800,
//             fontSize: "15px",
//           }}
//         >
//           Start for free →
//         </a>
//       </section>

//       {/* ── Footer ── */}
//       <footer style={{ background: "#060e1c", padding: "3rem 1.5rem 2rem", color: "#64748b" }}>
//         <div
//           style={{
//             maxWidth: "1000px",
//             margin: "0 auto",
//             display: "flex",
//             flexWrap: "wrap",
//             gap: "2rem",
//             justifyContent: "space-between",
//             marginBottom: "2rem",
//           }}
//         >
//           <div style={{ flex: "1 1 200px" }}>
//             <p style={{ color: "#fff", fontWeight: 800, fontSize: "18px", marginBottom: "10px" }}>
//               🚛 Swift<span style={{ color: "#f59e0b" }}>Move</span>
//             </p>
//             <p style={{ fontSize: "13px", lineHeight: 1.7 }}>
//               India's most reliable transport and logistics partner, delivering across 340+ cities.
//             </p>
//           </div>
//           {[
//             { title: "Services", links: ["Road Freight", "Air Cargo", "Sea Freight", "Warehousing"] },
//             { title: "Company", links: ["About Us", "Careers", "Press", "Contact"] },
//             { title: "Support", links: ["Track Shipment", "Get Quote", "FAQs", "Help Center"] },
//           ].map((col) => (
//             <div key={col.title} style={{ flex: "1 1 140px" }}>
//               <p style={{ color: "#fff", fontWeight: 700, fontSize: "14px", marginBottom: "12px" }}>{col.title}</p>
//               <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
//                 {col.links.map((l) => (
//                   <li key={l} style={{ marginBottom: "8px" }}>
//                     <a href="#" style={{ color: "#64748b", textDecoration: "none", fontSize: "13px" }}>
//                       {l}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//         <div
//           style={{
//             borderTop: "1px solid rgba(255,255,255,0.07)",
//             paddingTop: "1.5rem",
//             textAlign: "center",
//             fontSize: "12px",
//           }}
//         >
//           © 2026 SwiftMove Logistics Pvt. Ltd. All rights reserved.
//         </div>
//       </footer>
//     </div>
//   );
// }


// import { useState, useEffect, useRef } from "react";

// // ── Navbar ──────────────────────────────────────────────────────────────────
// function Navbar() {
//   const [offcanvasOpen, setOffcanvasOpen] = useState(false);
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [scrolled, setScrolled] = useState(false);
//   const dropdownRef = useRef(null);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => {
//     const handleOutside = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target))
//         setDropdownOpen(false);
//     };
//     document.addEventListener("mousedown", handleOutside);
//     return () => document.removeEventListener("mousedown", handleOutside);
//   }, []);

//   useEffect(() => {
//     document.body.style.overflow = offcanvasOpen ? "hidden" : "";
//     return () => (document.body.style.overflow = "");
//   }, [offcanvasOpen]);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     alert(`Searching: ${searchQuery}`);
//   };

//   return (
//     <>
//       <nav
//         style={{
//           position: "fixed",
//           top: 0,
//           left: 0,
//           right: 0,
//           zIndex: 1030,
//           background: scrolled ? "#0a1628" : "transparent",
//           transition: "background 0.4s ease, box-shadow 0.4s ease",
//           boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.3)" : "none",
//           padding: "0 1.5rem",
//           height: "68px",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "space-between",
//         }}
//       >
//         {/* Brand */}
//         <a
//           href="#"
//           style={{
//             textDecoration: "none",
//             display: "flex",
//             alignItems: "center",
//             gap: "10px",
//           }}
//         >
//           <span style={{ fontSize: "28px" }}>🚛</span>
//           <span
//             style={{
//               fontFamily: "'Segoe UI', sans-serif",
//               fontWeight: 800,
//               fontSize: "20px",
//               color: "#fff",
//               letterSpacing: "-0.3px",
//             }}
//           >
//             Swift<span style={{ color: "#f59e0b" }}>Move</span>
//           </span>
//         </a>

//         {/* Desktop nav links */}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: "28px",
//           }}
//           className="d-none d-lg-flex"
//         >
//           {["Home", "Services", "Fleet", "Tracking", "Contact"].map((item) => (
//             <a
//               key={item}
//               href="#"
//               style={{
//                 color: "#e2e8f0",
//                 textDecoration: "none",
//                 fontSize: "14px",
//                 fontWeight: 500,
//                 transition: "color 0.2s",
//               }}
//               onMouseEnter={(e) => (e.target.style.color = "#f59e0b")}
//               onMouseLeave={(e) => (e.target.style.color = "#e2e8f0")}
//             >
//               {item}
//             </a>
//           ))}
//           <a
//             href="#booking"
//             style={{
//               background: "#f59e0b",
//               color: "#0a1628",
//               padding: "8px 20px",
//               borderRadius: "6px",
//               textDecoration: "none",
//               fontSize: "14px",
//               fontWeight: 700,
//               transition: "background 0.2s",
//             }}
//             onMouseEnter={(e) => (e.target.style.background = "#d97706")}
//             onMouseLeave={(e) => (e.target.style.background = "#f59e0b")}
//           >
//             Book Now
//           </a>
//         </div>

//         {/* Hamburger */}
//         <button
//           onClick={() => setOffcanvasOpen(true)}
//           className="d-lg-none"
//           style={{
//             background: "transparent",
//             border: "1.5px solid rgba(255,255,255,0.4)",
//             borderRadius: "6px",
//             padding: "6px 10px",
//             cursor: "pointer",
//             color: "#fff",
//             fontSize: "18px",
//           }}
//           aria-label="Toggle navigation"
//         >
//           ☰
//         </button>
//       </nav>

//       {/* Backdrop */}
//       {offcanvasOpen && (
//         <div
//           onClick={() => setOffcanvasOpen(false)}
//           style={{
//             position: "fixed",
//             inset: 0,
//             background: "rgba(0,0,0,0.5)",
//             zIndex: 1040,
//           }}
//         />
//       )}

//       {/* Offcanvas */}
//       <div
//         style={{
//           position: "fixed",
//           top: 0,
//           right: 0,
//           height: "100%",
//           width: "280px",
//           background: "#0a1628",
//           zIndex: 1045,
//           transform: offcanvasOpen ? "translateX(0)" : "translateX(100%)",
//           transition: "transform 0.3s ease",
//           display: "flex",
//           flexDirection: "column",
//         }}
//       >
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             padding: "1.25rem 1.5rem",
//             borderBottom: "1px solid rgba(255,255,255,0.1)",
//           }}
//         >
//           <span style={{ color: "#fff", fontWeight: 700, fontSize: "18px" }}>
//             🚛 Swift<span style={{ color: "#f59e0b" }}>Move</span>
//           </span>
//           <button
//             onClick={() => setOffcanvasOpen(false)}
//             style={{
//               background: "transparent",
//               border: "none",
//               color: "#fff",
//               fontSize: "20px",
//               cursor: "pointer",
//             }}
//           >
//             ✕
//           </button>
//         </div>

//         <div style={{ padding: "1rem 1.5rem", flex: 1, overflowY: "auto" }}>
//           <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem" }}>
//             {["Home", "Services", "Fleet", "Tracking"].map((item) => (
//               <li key={item} style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
//                 <a
//                   href="#"
//                   onClick={() => setOffcanvasOpen(false)}
//                   style={{
//                     display: "block",
//                     padding: "13px 0",
//                     color: "#e2e8f0",
//                     textDecoration: "none",
//                     fontSize: "15px",
//                     fontWeight: 500,
//                   }}
//                 >
//                   {item}
//                 </a>
//               </li>
//             ))}

//             {/* Dropdown */}
//             <li ref={dropdownRef} style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
//               <button
//                 onClick={() => setDropdownOpen((p) => !p)}
//                 style={{
//                   width: "100%",
//                   background: "transparent",
//                   border: "none",
//                   color: "#e2e8f0",
//                   fontSize: "15px",
//                   fontWeight: 500,
//                   padding: "13px 0",
//                   textAlign: "left",
//                   cursor: "pointer",
//                   display: "flex",
//                   justifyContent: "space-between",
//                 }}
//               >
//                 Company {dropdownOpen ? "▲" : "▼"}
//               </button>
//               {dropdownOpen && (
//                 <ul style={{ listStyle: "none", padding: "0 0 8px 12px", margin: 0 }}>
//                   {["About Us", "Careers", "Press", "Contact"].map((d) => (
//                     <li key={d}>
//                       <a
//                         href="#"
//                         onClick={() => { setDropdownOpen(false); setOffcanvasOpen(false); }}
//                         style={{
//                           display: "block",
//                           padding: "8px 0",
//                           color: "#94a3b8",
//                           textDecoration: "none",
//                           fontSize: "14px",
//                         }}
//                       >
//                         {d}
//                       </a>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </li>
//           </ul>

//           <form onSubmit={handleSearch} style={{ display: "flex", gap: "8px" }}>
//             <input
//               type="search"
//               placeholder="Search..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               style={{
//                 flex: 1,
//                 padding: "8px 12px",
//                 borderRadius: "6px",
//                 border: "1px solid rgba(255,255,255,0.2)",
//                 background: "rgba(255,255,255,0.08)",
//                 color: "#fff",
//                 fontSize: "14px",
//                 outline: "none",
//               }}
//             />
//             <button
//               type="submit"
//               style={{
//                 background: "#f59e0b",
//                 border: "none",
//                 borderRadius: "6px",
//                 padding: "8px 14px",
//                 color: "#0a1628",
//                 fontWeight: 700,
//                 cursor: "pointer",
//                 fontSize: "14px",
//               }}
//             >
//               Go
//             </button>
//           </form>

//           <a
//             href="#booking"
//             onClick={() => setOffcanvasOpen(false)}
//             style={{
//               display: "block",
//               marginTop: "1.5rem",
//               background: "#f59e0b",
//               color: "#0a1628",
//               padding: "12px",
//               borderRadius: "8px",
//               textAlign: "center",
//               textDecoration: "none",
//               fontWeight: 700,
//               fontSize: "15px",
//             }}
//           >
//             Book a Shipment
//           </a>
//         </div>
//       </div>
//     </>
//   );
// }

// // ── Stat Card ────────────────────────────────────────────────────────────────
// function StatCard({ value, label, icon }) {
//   return (
//     <div
//       style={{
//         background: "rgba(255,255,255,0.07)",
//         border: "1px solid rgba(255,255,255,0.12)",
//         borderRadius: "12px",
//         padding: "1.5rem",
//         textAlign: "center",
//         flex: "1 1 150px",
//       }}
//     >
//       <div style={{ fontSize: "32px", marginBottom: "6px" }}>{icon}</div>
//       <div style={{ fontSize: "28px", fontWeight: 800, color: "#f59e0b" }}>{value}</div>
//       <div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "4px" }}>{label}</div>
//     </div>
//   );
// }

// // ── Service Card (small clickable tile) ──────────────────────────────────────
// function ServiceCard({ icon, title, active, onClick }) {
//   return (
//     <div
//       onClick={onClick}
//       style={{
//         background: active ? "#f59e0b" : "#fff",
//         border: `1.5px solid ${active ? "#f59e0b" : "#e5e7eb"}`,
//         borderRadius: "12px",
//         padding: "1.25rem 0.75rem",
//         textAlign: "center",
//         transition: "all 0.2s ease",
//         cursor: "pointer",
//         width: "140px",
//         flexShrink: 0,
//         boxShadow: active ? "0 4px 16px rgba(245,158,11,0.3)" : "0 1px 4px rgba(0,0,0,0.05)",
//       }}
//     >
//       <div style={{ fontSize: "32px", marginBottom: "8px" }}>{icon}</div>
//       <p
//         style={{
//           fontWeight: 700,
//           fontSize: "12px",
//           color: active ? "#0a1628" : "#374151",
//           margin: 0,
//           lineHeight: 1.3,
//         }}
//       >
//         {title}
//       </p>
//     </div>
//   );
// }

// // ── Service Detail Panel ──────────────────────────────────────────────────────
// function ServiceDetail({ service }) {
//   const [imgLoaded, setImgLoaded] = useState(false);

//   useEffect(() => {
//     setImgLoaded(false);
//     const img = new Image();
//     img.src = service.image;
//     img.onload = () => setImgLoaded(true);
//   }, [service]);

//   if (!service) return null;

//   return (
//     <div
//       key={service.title}
//       style={{
//         display: "flex",
//         flexWrap: "wrap",
//         background: "#0a1628",
//         borderRadius: "16px",
//         overflow: "hidden",
//         minHeight: "320px",
//         marginTop: "2rem",
//         boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
//         animation: "fadeSlide 0.3s ease",
//       }}
//     >
//       {/* Left: text */}
//       <div style={{ flex: "1 1 340px", padding: "2.5rem 2rem" }}>
//         <div style={{ fontSize: "44px", marginBottom: "10px" }}>{service.icon}</div>
//         <h3 style={{ color: "#f59e0b", fontWeight: 800, fontSize: "22px", marginBottom: "10px" }}>
//           {service.title}
//         </h3>
//         <p style={{ color: "#cbd5e1", fontSize: "14px", lineHeight: 1.75, marginBottom: "18px" }}>
//           {service.desc}
//         </p>
//         <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px" }}>
//           {service.features.map((f) => (
//             <li
//               key={f}
//               style={{
//                 color: "#e2e8f0",
//                 fontSize: "14px",
//                 padding: "6px 0",
//                 display: "flex",
//                 alignItems: "center",
//                 gap: "10px",
//                 borderBottom: "1px solid rgba(255,255,255,0.05)",
//               }}
//             >
//               <span
//                 style={{
//                   background: "#f59e0b",
//                   color: "#0a1628",
//                   borderRadius: "50%",
//                   width: "20px",
//                   height: "20px",
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   fontSize: "11px",
//                   fontWeight: 900,
//                   flexShrink: 0,
//                 }}
//               >
//                 ✓
//               </span>
//               {f}
//             </li>
//           ))}
//         </ul>

//         {/* Stat badge */}
//         <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
//           <div
//             style={{
//               background: "rgba(245,158,11,0.12)",
//               border: "1px solid rgba(245,158,11,0.3)",
//               borderRadius: "10px",
//               padding: "10px 18px",
//             }}
//           >
//             <p style={{ color: "#f59e0b", fontWeight: 800, fontSize: "20px", margin: 0 }}>
//               {service.stat}
//             </p>
//             <p style={{ color: "#94a3b8", fontSize: "11px", margin: "2px 0 0" }}>
//               {service.statLabel}
//             </p>
//           </div>
//         </div>

//         <button
//           style={{
//             background: "#f59e0b",
//             color: "#0a1628",
//             border: "none",
//             borderRadius: "8px",
//             padding: "11px 28px",
//             fontWeight: 700,
//             fontSize: "14px",
//             cursor: "pointer",
//             transition: "background 0.2s",
//           }}
//           onMouseEnter={(e) => (e.target.style.background = "#d97706")}
//           onMouseLeave={(e) => (e.target.style.background = "#f59e0b")}
//         >
//           View More →
//         </button>
//       </div>

//       {/* Right: real image */}
//       <div
//         style={{
//           flex: "1 1 340px",
//           position: "relative",
//           minHeight: "300px",
//           overflow: "hidden",
//         }}
//       >
//         {/* Skeleton loader */}
//         {!imgLoaded && (
//           <div
//             style={{
//               position: "absolute",
//               inset: 0,
//               background: "linear-gradient(90deg, #1e3a5f 25%, #243f6a 50%, #1e3a5f 75%)",
//               backgroundSize: "200% 100%",
//               animation: "shimmer 1.4s infinite",
//             }}
//           />
//         )}

//         <img
//           src={service.image}
//           alt={service.title}
//           onLoad={() => setImgLoaded(true)}
//           style={{
//             width: "100%",
//             height: "100%",
//             objectFit: "cover",
//             display: "block",
//             opacity: imgLoaded ? 1 : 0,
//             transition: "opacity 0.4s ease",
//             position: "absolute",
//             inset: 0,
//           }}
//         />

//         {/* Gradient overlay on image */}
//         <div
//           style={{
//             position: "absolute",
//             inset: 0,
//             background:
//               "linear-gradient(to right, rgba(10,22,40,0.55) 0%, rgba(10,22,40,0.1) 60%, transparent 100%)",
//             pointerEvents: "none",
//           }}
//         />

//         {/* Service label badge on image */}
//         <div
//           style={{
//             position: "absolute",
//             bottom: "20px",
//             right: "20px",
//             background: "rgba(10,22,40,0.75)",
//             backdropFilter: "blur(6px)",
//             border: "1px solid rgba(245,158,11,0.4)",
//             borderRadius: "10px",
//             padding: "8px 14px",
//             display: "flex",
//             alignItems: "center",
//             gap: "8px",
//           }}
//         >
//           <span style={{ color: "#f59e0b", fontWeight: 700, fontSize: "13px" }}>{service.title}</span>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ── Booking Form ─────────────────────────────────────────────────────────────
// function BookingForm() {
//   const [form, setForm] = useState({ from: "", to: "", type: "", date: "" });
//   const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

//   const inputSt = {
//     width: "100%",
//     padding: "10px 14px",
//     borderRadius: "8px",
//     border: "1.5px solid #d1d5db",
//     fontSize: "14px",
//     outline: "none",
//     background: "#fff",
//   };

//   const handleBook = (e) => {
//     e.preventDefault();
//     if (!form.from || !form.to || !form.type || !form.date) {
//       alert("Please fill in all fields.");
//       return;
//     }
//     alert(`Booking confirmed!\nFrom: ${form.from}\nTo: ${form.to}\nType: ${form.type}\nDate: ${form.date}`);
//   };

//   return (
//     <form onSubmit={handleBook}>
//       <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
//         <div style={{ flex: "1 1 180px" }}>
//           <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>
//             From
//           </label>
//           <input style={inputSt} type="text" placeholder="Origin city" value={form.from} onChange={set("from")} />
//         </div>
//         <div style={{ flex: "1 1 180px" }}>
//           <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>
//             To
//           </label>
//           <input style={inputSt} type="text" placeholder="Destination city" value={form.to} onChange={set("to")} />
//         </div>
//         <div style={{ flex: "1 1 180px" }}>
//           <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>
//             Cargo type
//           </label>
//           <select style={inputSt} value={form.type} onChange={set("type")}>
//             <option value="">Select type</option>
//             <option>General Goods</option>
//             <option>Refrigerated</option>
//             <option>Heavy Machinery</option>
//             <option>Hazardous Materials</option>
//             <option>Furniture</option>
//           </select>
//         </div>
//         <div style={{ flex: "1 1 160px" }}>
//           <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>
//             Pickup date
//           </label>
//           <input style={inputSt} type="date" value={form.date} onChange={set("date")} />
//         </div>
//         <div style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end" }}>
//           <button
//             type="submit"
//             style={{
//               background: "#f59e0b",
//               color: "#0a1628",
//               border: "none",
//               borderRadius: "8px",
//               padding: "10px 28px",
//               fontWeight: 700,
//               fontSize: "14px",
//               cursor: "pointer",
//               height: "42px",
//               whiteSpace: "nowrap",
//             }}
//           >
//             Get Quote →
//           </button>
//         </div>
//       </div>
//     </form>
//   );
// }

// // ── Home Page ────────────────────────────────────────────────────────────────
// export default function Home() {
//   const services = [
//     {
//       icon: "🚛", title: "Road Freight",
//       desc: "Full-load and part-load trucking across all major routes with real-time GPS tracking and dedicated drivers.",
//       features: ["Timely Delivery", "Live GPS Tracking", "Secure Packaging", "Nationwide Coverage"],
//       stat: "340+", statLabel: "Cities covered",
//       image: "https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=900",
//     },
//     {
//       icon: "✈️", title: "Air Cargo",
//       desc: "Express air freight for time-critical shipments to over 150 domestic and international destinations.",
//       features: ["Same-day Dispatch", "Priority Handling", "Customs Clearance", "Door-to-Door"],
//       stat: "150+", statLabel: "Destinations",
//       image: "https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg?auto=compress&cs=tinysrgb&w=900",
//     },
//     {
//       icon: "🚢", title: "Sea Freight",
//       desc: "Cost-effective FCL and LCL ocean shipping with port-to-door delivery and full documentation support.",
//       features: ["FCL & LCL Options", "Port-to-Door", "Documentation Support", "Cargo Insurance"],
//       stat: "50+", statLabel: "Port connections",
//       image: "https://images.pexels.com/photos/906982/pexels-photo-906982.jpeg?auto=compress&cs=tinysrgb&w=900",
//     },
//     {
//       icon: "🏭", title: "Warehousing",
//       desc: "Secure, climate-controlled storage facilities with real-time inventory management and order fulfilment.",
//       features: ["Climate Controlled", "24/7 CCTV Security", "Inventory Management", "Pick & Pack"],
//       stat: "2M+", statLabel: "Sq. ft. storage",
//       image: "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=900",
//     },
//     {
//       icon: "📦", title: "Last Mile",
//       desc: "Fast, reliable last-mile delivery directly to your customer's doorstep with proof of delivery.",
//       features: ["Proof of Delivery", "Flexible Slots", "Returns Handling", "Real-time Updates"],
//       stat: "98.6%", statLabel: "On-time rate",
//       image: "https://images.pexels.com/photos/7363032/pexels-photo-7363032.jpeg?auto=compress&cs=tinysrgb&w=900",
//     },
//     {
//       icon: "🏠", title: "Household Shifting",
//       desc: "Professional packing, loading, and moving services for households relocating across cities.",
//       features: ["Expert Packing", "Fragile Item Care", "Insurance Covered", "Unpacking Support"],
//       stat: "10K+", statLabel: "Homes moved",
//       image: "https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=900",
//     },
//     {
//       icon: "🚗", title: "Car Carrier",
//       desc: "Safe and secure car transportation across India using enclosed and open carrier services.",
//       features: ["Enclosed Carriers", "Zero Damage Policy", "Door Pickup", "Real-time Tracking"],
//       stat: "5K+", statLabel: "Vehicles moved",
//       image: "https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=900",
//     },
//     {
//       icon: "🔗", title: "Supply Chain",
//       desc: "End-to-end supply chain solutions designed around your business needs and delivery timelines.",
//       features: ["Custom Solutions", "Multi-modal Logistics", "Analytics Dashboard", "Dedicated Manager"],
//       stat: "2000+", statLabel: "Business clients",
//       image: "https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=900",
//     },
//   ];

//   const [activeService, setActiveService] = useState(services[0]);
//   const detailRef = useRef(null);

//   const handleServiceClick = (s) => {
//     setActiveService(s);
//     setTimeout(() => {
//       if (detailRef.current) {
//         detailRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
//       }
//     }, 50);
//   };

//   const testimonials = [
//     { name: "Anil Sharma", role: "Operations Head, TechMart", text: "SwiftMove cut our delivery times by 40%. Tracking is seamless and the team is always responsive.", avatar: "AS" },
//     { name: "Priya Mehta", role: "Founder, FreshBite Co.", text: "Our refrigerated goods arrive in perfect condition every single time. Exceptional cold-chain service.", avatar: "PM" },
//     { name: "Rahul Joshi", role: "Logistics Manager, BuildIt", text: "Handled our heavy machinery shipment with zero damage. Professional from pickup to delivery.", avatar: "RJ" },
//   ];

//   return (
//     <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", overflowX: "hidden" }}>
//       <Navbar />

//       {/* ── Hero ── */}
//       <section
//         style={{
//           minHeight: "100vh",
//           background: "linear-gradient(135deg, #0a1628 0%, #1e3a5f 60%, #0f2942 100%)",
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//           justifyContent: "center",
//           textAlign: "center",
//           padding: "7rem 1.5rem 4rem",
//           position: "relative",
//           overflow: "hidden",
//         }}
//       >
//         {/* Background road lines decorative */}
//         <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "repeating-linear-gradient(0deg, #fff 0px, #fff 2px, transparent 2px, transparent 60px), repeating-linear-gradient(90deg, #fff 0px, #fff 2px, transparent 2px, transparent 80px)", pointerEvents: "none" }} />

//         <span
//           style={{
//             display: "inline-block",
//             background: "rgba(245,158,11,0.15)",
//             color: "#f59e0b",
//             border: "1px solid rgba(245,158,11,0.3)",
//             borderRadius: "20px",
//             padding: "5px 16px",
//             fontSize: "13px",
//             fontWeight: 600,
//             marginBottom: "20px",
//             letterSpacing: "0.5px",
//           }}
//         >
//           🚀 India's Fastest Growing Logistics Network
//         </span>

//         <h1
//           style={{
//             fontSize: "clamp(2.2rem, 6vw, 4.2rem)",
//             fontWeight: 900,
//             color: "#fff",
//             lineHeight: 1.1,
//             marginBottom: "1.25rem",
//             maxWidth: "780px",
//           }}
//         >
//           Move Anything,{" "}
//           <span style={{ color: "#f59e0b" }}>Anywhere,</span>{" "}
//           Anytime
//         </h1>

//         <p
//           style={{
//             fontSize: "clamp(15px, 2vw, 18px)",
//             color: "#94a3b8",
//             maxWidth: "560px",
//             lineHeight: 1.7,
//             marginBottom: "2.5rem",
//           }}
//         >
//           From a single parcel to full container loads — SwiftMove delivers on time, every time, with live GPS tracking and dedicated support.
//         </p>

//         <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center", marginBottom: "4rem" }}>
//           <a
//             href="#booking"
//             style={{
//               background: "#f59e0b",
//               color: "#0a1628",
//               padding: "14px 32px",
//               borderRadius: "8px",
//               textDecoration: "none",
//               fontWeight: 800,
//               fontSize: "15px",
//             }}
//           >
//             Book a Shipment
//           </a>
//           <a
//             href="#services"
//             style={{
//               background: "transparent",
//               color: "#fff",
//               padding: "14px 32px",
//               borderRadius: "8px",
//               textDecoration: "none",
//               fontWeight: 600,
//               fontSize: "15px",
//               border: "1.5px solid rgba(255,255,255,0.3)",
//             }}
//           >
//             Our Services
//           </a>
//         </div>

//         {/* Stats */}
//         <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center", maxWidth: "700px" }}>
//           <StatCard value="12K+" label="Deliveries monthly" icon="📦" />
//           <StatCard value="98.6%" label="On-time rate" icon="⏱️" />
//           <StatCard value="340+" label="Cities covered" icon="🗺️" />
//           <StatCard value="24/7" label="Customer support" icon="🎧" />
//         </div>
//       </section>

//       {/* ── Booking Form ── */}
//       <section
//         id="booking"
//         style={{
//           background: "#f8fafc",
//           padding: "3rem 1.5rem",
//           borderBottom: "1px solid #e5e7eb",
//         }}
//       >
//         <div style={{ maxWidth: "960px", margin: "0 auto" }}>
//           <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#0a1628", marginBottom: "1.5rem" }}>
//             📋 Get an instant quote
//           </h2>
//           <div
//             style={{
//               background: "#fff",
//               borderRadius: "14px",
//               border: "1px solid #e5e7eb",
//               padding: "1.75rem",
//               boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
//             }}
//           >
//             <BookingForm />
//           </div>
//         </div>
//       </section>

//       {/* ── Services ── */}
//       <section id="services" style={{ padding: "5rem 1.5rem", background: "#f8fafc" }}>
//         <style>{`
//           @keyframes fadeSlide {
//             from { opacity: 0; transform: translateY(12px); }
//             to   { opacity: 1; transform: translateY(0); }
//           }
//           @keyframes shimmer {
//             0%   { background-position: 200% 0; }
//             100% { background-position: -200% 0; }
//           }
//         `}</style>
//         <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
//           <p style={{ textAlign: "center", color: "#f59e0b", fontWeight: 700, fontSize: "13px", letterSpacing: "1px", marginBottom: "8px" }}>
//             WHAT WE OFFER
//           </p>
//           <h2 style={{ textAlign: "center", fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, color: "#0a1628", marginBottom: "2.5rem" }}>
//             End-to-end transport solutions
//           </h2>

//           {/* Tile grid */}
//           <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
//             {services.map((s) => (
//               <ServiceCard
//                 key={s.title}
//                 icon={s.icon}
//                 title={s.title}
//                 active={activeService?.title === s.title}
//                 onClick={() => handleServiceClick(s)}
//               />
//             ))}
//           </div>

//           {/* Detail panel */}
//           <div ref={detailRef}>
//             <ServiceDetail service={activeService} />
//           </div>
//         </div>
//       </section>

//       {/* ── Why Us ── */}
//       <section style={{ background: "#0a1628", padding: "5rem 1.5rem" }}>
//         <div style={{ maxWidth: "1000px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "3rem", alignItems: "center" }}>
//           <div style={{ flex: "1 1 300px" }}>
//             <p style={{ color: "#f59e0b", fontWeight: 700, fontSize: "13px", letterSpacing: "1px", marginBottom: "10px" }}>WHY SWIFTMOVE</p>
//             <h2 style={{ color: "#fff", fontSize: "clamp(1.6rem, 4vw, 2.2rem)", fontWeight: 800, lineHeight: 1.2, marginBottom: "1.25rem" }}>
//               Built for businesses that can't afford delays
//             </h2>
//             <p style={{ color: "#94a3b8", fontSize: "15px", lineHeight: 1.7 }}>
//               We've built our network around reliability — GPS-tracked fleets, vetted drivers, and a support team that answers in under 60 seconds.
//             </p>
//           </div>
//           <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "16px" }}>
//             {[
//               ["🛰️", "Live GPS tracking", "Know exactly where your shipment is at every moment."],
//               ["🔒", "Cargo insurance", "All shipments covered up to ₹50 lakh as standard."],
//               ["📞", "60-second support", "Dedicated account manager, not a chatbot."],
//               ["♻️", "Green fleet", "30% of our fleet runs on CNG and EV — carbon-conscious logistics."],
//             ].map(([icon, title, desc]) => (
//               <div
//                 key={title}
//                 style={{
//                   display: "flex",
//                   gap: "14px",
//                   background: "rgba(255,255,255,0.05)",
//                   borderRadius: "10px",
//                   padding: "1rem 1.25rem",
//                   border: "1px solid rgba(255,255,255,0.08)",
//                 }}
//               >
//                 <span style={{ fontSize: "22px", flexShrink: 0 }}>{icon}</span>
//                 <div>
//                   <p style={{ color: "#fff", fontWeight: 700, fontSize: "14px", margin: "0 0 3px" }}>{title}</p>
//                   <p style={{ color: "#64748b", fontSize: "13px", margin: 0 }}>{desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── Testimonials ── */}
//       <section style={{ background: "#f8fafc", padding: "5rem 1.5rem" }}>
//         <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
//           <p style={{ textAlign: "center", color: "#f59e0b", fontWeight: 700, fontSize: "13px", letterSpacing: "1px", marginBottom: "8px" }}>
//             CUSTOMER STORIES
//           </p>
//           <h2 style={{ textAlign: "center", fontSize: "clamp(1.5rem, 4vw, 2.2rem)", fontWeight: 800, color: "#0a1628", marginBottom: "3rem" }}>
//             Trusted by 2,000+ businesses
//           </h2>
//           <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
//             {testimonials.map((t) => (
//               <div
//                 key={t.name}
//                 style={{
//                   background: "#fff",
//                   border: "1px solid #e5e7eb",
//                   borderRadius: "14px",
//                   padding: "1.75rem",
//                   flex: "1 1 260px",
//                   maxWidth: "320px",
//                   boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
//                 }}
//               >
//                 <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "14px" }}>
//                   <div
//                     style={{
//                       width: "42px",
//                       height: "42px",
//                       borderRadius: "50%",
//                       background: "#0a1628",
//                       color: "#f59e0b",
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       fontWeight: 800,
//                       fontSize: "14px",
//                       flexShrink: 0,
//                     }}
//                   >
//                     {t.avatar}
//                   </div>
//                   <div>
//                     <p style={{ fontWeight: 700, fontSize: "14px", margin: 0, color: "#0a1628" }}>{t.name}</p>
//                     <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>{t.role}</p>
//                   </div>
//                 </div>
//                 <p style={{ fontSize: "14px", color: "#374151", lineHeight: 1.65, margin: 0 }}>"{t.text}"</p>
//                 <div style={{ marginTop: "12px", color: "#f59e0b", fontSize: "14px" }}>★★★★★</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── CTA Banner ── */}
//       <section
//         style={{
//           background: "#f59e0b",
//           padding: "4rem 1.5rem",
//           textAlign: "center",
//         }}
//       >
//         <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 900, color: "#0a1628", marginBottom: "12px" }}>
//           Ready to ship smarter?
//         </h2>
//         <p style={{ color: "#78350f", fontSize: "16px", marginBottom: "2rem" }}>
//           Join thousands of businesses that trust SwiftMove for every delivery.
//         </p>
//         <a
//           href="#booking"
//           style={{
//             background: "#0a1628",
//             color: "#fff",
//             padding: "14px 36px",
//             borderRadius: "8px",
//             textDecoration: "none",
//             fontWeight: 800,
//             fontSize: "15px",
//           }}
//         >
//           Start for free →
//         </a>
//       </section>

//       {/* ── Footer ── */}
//       <footer style={{ background: "#060e1c", padding: "3rem 1.5rem 2rem", color: "#64748b" }}>
//         <div
//           style={{
//             maxWidth: "1000px",
//             margin: "0 auto",
//             display: "flex",
//             flexWrap: "wrap",
//             gap: "2rem",
//             justifyContent: "space-between",
//             marginBottom: "2rem",
//           }}
//         >
//           <div style={{ flex: "1 1 200px" }}>
//             <p style={{ color: "#fff", fontWeight: 800, fontSize: "18px", marginBottom: "10px" }}>
//               🚛 Swift<span style={{ color: "#f59e0b" }}>Move</span>
//             </p>
//             <p style={{ fontSize: "13px", lineHeight: 1.7 }}>
//               India's most reliable transport and logistics partner, delivering across 340+ cities.
//             </p>
//           </div>
//           {[
//             { title: "Services", links: ["Road Freight", "Air Cargo", "Sea Freight", "Warehousing"] },
//             { title: "Company", links: ["About Us", "Careers", "Press", "Contact"] },
//             { title: "Support", links: ["Track Shipment", "Get Quote", "FAQs", "Help Center"] },
//           ].map((col) => (
//             <div key={col.title} style={{ flex: "1 1 140px" }}>
//               <p style={{ color: "#fff", fontWeight: 700, fontSize: "14px", marginBottom: "12px" }}>{col.title}</p>
//               <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
//                 {col.links.map((l) => (
//                   <li key={l} style={{ marginBottom: "8px" }}>
//                     <a href="#" style={{ color: "#64748b", textDecoration: "none", fontSize: "13px" }}>
//                       {l}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//         <div
//           style={{
//             borderTop: "1px solid rgba(255,255,255,0.07)",
//             paddingTop: "1.5rem",
//             textAlign: "center",
//             fontSize: "12px",
//           }}
//         >
//           © 2026 SwiftMove Logistics Pvt. Ltd. All rights reserved.
//         </div>
//       </footer>
//     </div>
//   );
// }


import { useState, useEffect, useRef } from "react";

// ── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  const [offcanvasOpen, setOffcanvasOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = offcanvasOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [offcanvasOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching: ${searchQuery}`);
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1030,
          background: scrolled ? "#0a1628" : "transparent",
          transition: "background 0.4s ease, box-shadow 0.4s ease",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.3)" : "none",
          padding: "0 1.5rem",
          height: "68px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Brand */}
        <a
          href="#"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span style={{ fontSize: "28px" }}>🚛</span>
          <span
            style={{
              fontFamily: "'Segoe UI', sans-serif",
              fontWeight: 800,
              fontSize: "20px",
              color: "#fff",
              letterSpacing: "-0.3px",
            }}
          >
            Swift<span style={{ color: "#f59e0b" }}>Move</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
          }}
          className="d-none d-lg-flex"
        >
          {["Home", "Services", "Fleet", "Tracking", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                color: "#e2e8f0",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 500,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#f59e0b")}
              onMouseLeave={(e) => (e.target.style.color = "#e2e8f0")}
            >
              {item}
            </a>
          ))}
          {/* <a
            href="#booking"
            style={{
              background: "#f59e0b",
              color: "#0a1628",
              padding: "8px 20px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 700,
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.background = "#d97706")}
            onMouseLeave={(e) => (e.target.style.background = "#f59e0b")}
          >
            Book Now
          </a> */}

            <NavLink
  to="/register"
  style={{
    background: "#f59e0b",
    color: "#0a1628",
    padding: "8px 20px",
     borderRadius: "6px",
     textDecoration: "none",
     fontSize: "14px",
     fontWeight: 700,
     transition: "background 0.2s",
   }}
   onMouseEnter={(e) => (e.target.style.background = "#d97706")}
   onMouseLeave={(e) => (e.target.style.background = "#f59e0b")}
 >
   SignUp/Login
 </NavLink> 

        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOffcanvasOpen(true)}
          className="d-lg-none"
          style={{
            background: "transparent",
            border: "1.5px solid rgba(255,255,255,0.4)",
            borderRadius: "6px",
            padding: "6px 10px",
            cursor: "pointer",
            color: "#fff",
            fontSize: "18px",
          }}
          aria-label="Toggle navigation"
        >
          ☰
        </button>
      </nav>

      {/* Backdrop */}
      {offcanvasOpen && (
        <div
          onClick={() => setOffcanvasOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 1040,
          }}
        />
      )}

      {/* Offcanvas */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100%",
          width: "280px",
          background: "#0a1628",
          zIndex: 1045,
          transform: offcanvasOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "1.25rem 1.5rem",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <span style={{ color: "#fff", fontWeight: 700, fontSize: "18px" }}>
            🚛 Swift<span style={{ color: "#f59e0b" }}>Move</span>
          </span>
          <button
            onClick={() => setOffcanvasOpen(false)}
            style={{
              background: "transparent",
              border: "none",
              color: "#fff",
              fontSize: "20px",
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ padding: "1rem 1.5rem", flex: 1, overflowY: "auto" }}>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem" }}>
            {["Home", "Services", "Fleet", "Tracking"].map((item) => (
              <li key={item} style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <a
                  href="#"
                  onClick={() => setOffcanvasOpen(false)}
                  style={{
                    display: "block",
                    padding: "13px 0",
                    color: "#e2e8f0",
                    textDecoration: "none",
                    fontSize: "15px",
                    fontWeight: 500,
                  }}
                >
                  {item}
                </a>
              </li>
            ))}

            {/* Dropdown */}
            <li ref={dropdownRef} style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <button
                onClick={() => setDropdownOpen((p) => !p)}
                style={{
                  width: "100%",
                  background: "transparent",
                  border: "none",
                  color: "#e2e8f0",
                  fontSize: "15px",
                  fontWeight: 500,
                  padding: "13px 0",
                  textAlign: "left",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                Company {dropdownOpen ? "▲" : "▼"}
              </button>
              {dropdownOpen && (
                <ul style={{ listStyle: "none", padding: "0 0 8px 12px", margin: 0 }}>
                  {["About Us", "Careers", "Press", "Contact"].map((d) => (
                    <li key={d}>
                      <a
                        href="#"
                        onClick={() => { setDropdownOpen(false); setOffcanvasOpen(false); }}
                        style={{
                          display: "block",
                          padding: "8px 0",
                          color: "#94a3b8",
                          textDecoration: "none",
                          fontSize: "14px",
                        }}
                      >
                        {d}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>

          <form onSubmit={handleSearch} style={{ display: "flex", gap: "8px" }}>
            <input
              type="search"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                flex: 1,
                padding: "8px 12px",
                borderRadius: "6px",
                border: "1px solid rgba(255,255,255,0.2)",
                background: "rgba(255,255,255,0.08)",
                color: "#fff",
                fontSize: "14px",
                outline: "none",
              }}
            />
            <button
              type="submit"
              style={{
                background: "#f59e0b",
                border: "none",
                borderRadius: "6px",
                padding: "8px 14px",
                color: "#0a1628",
                fontWeight: 700,
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Go
            </button>
          </form>

          <a
            href="#booking"
            onClick={() => setOffcanvasOpen(false)}
            style={{
              display: "block",
              marginTop: "1.5rem",
              background: "#f59e0b",
              color: "#0a1628",
              padding: "12px",
              borderRadius: "8px",
              textAlign: "center",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "15px",
            }}
          >
            Book a Shipment
          </a>
        </div>
      </div>
    </>
  );
}

// ── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ value, label, icon }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.07)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: "12px",
        padding: "1.5rem",
        textAlign: "center",
        flex: "1 1 150px",
      }}
    >
      <div style={{ fontSize: "32px", marginBottom: "6px" }}>{icon}</div>
      <div style={{ fontSize: "28px", fontWeight: 800, color: "#f59e0b" }}>{value}</div>
      <div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "4px" }}>{label}</div>
    </div>
  );
}

// ── Service Card (small clickable tile) ──────────────────────────────────────
function ServiceCard({ icon, title, active, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: active ? "#f59e0b" : "#fff",
        border: `1.5px solid ${active ? "#f59e0b" : "#e5e7eb"}`,
        borderRadius: "12px",
        padding: "1.25rem 0.75rem",
        textAlign: "center",
        transition: "all 0.2s ease",
        cursor: "pointer",
        width: "140px",
        flexShrink: 0,
        boxShadow: active ? "0 4px 16px rgba(245,158,11,0.3)" : "0 1px 4px rgba(0,0,0,0.05)",
      }}
    >
      <div style={{ fontSize: "32px", marginBottom: "8px" }}>{icon}</div>
      <p
        style={{
          fontWeight: 700,
          fontSize: "12px",
          color: active ? "#0a1628" : "#374151",
          margin: 0,
          lineHeight: 1.3,
        }}
      >
        {title}
      </p>
    </div>
  );
}

// ── Service Detail Panel ──────────────────────────────────────────────────────
function ServiceDetail({ service }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    setImgLoaded(false);
    const img = new Image();
    img.src = service.image;
    img.onload = () => setImgLoaded(true);
  }, [service]);

  if (!service) return null;

  return (
    <div
      key={service.title}
      style={{
        display: "flex",
        flexWrap: "wrap",
        background: "#0a1628",
        borderRadius: "16px",
        overflow: "hidden",
        minHeight: "320px",
        marginTop: "2rem",
        boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
        animation: "fadeSlide 0.3s ease",
      }}
    >
      {/* Left: text */}
      <div style={{ flex: "1 1 340px", padding: "2.5rem 2rem" }}>
        <div style={{ fontSize: "44px", marginBottom: "10px" }}>{service.icon}</div>
        <h3 style={{ color: "#f59e0b", fontWeight: 800, fontSize: "22px", marginBottom: "10px" }}>
          {service.title}
        </h3>
        <p style={{ color: "#cbd5e1", fontSize: "14px", lineHeight: 1.75, marginBottom: "18px" }}>
          {service.desc}
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px" }}>
          {service.features.map((f) => (
            <li
              key={f}
              style={{
                color: "#e2e8f0",
                fontSize: "14px",
                padding: "6px 0",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <span
                style={{
                  background: "#f59e0b",
                  color: "#0a1628",
                  borderRadius: "50%",
                  width: "20px",
                  height: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "11px",
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                ✓
              </span>
              {f}
            </li>
          ))}
        </ul>

        {/* Stat badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
          <div
            style={{
              background: "rgba(245,158,11,0.12)",
              border: "1px solid rgba(245,158,11,0.3)",
              borderRadius: "10px",
              padding: "10px 18px",
            }}
          >
            <p style={{ color: "#f59e0b", fontWeight: 800, fontSize: "20px", margin: 0 }}>
              {service.stat}
            </p>
            <p style={{ color: "#94a3b8", fontSize: "11px", margin: "2px 0 0" }}>
              {service.statLabel}
            </p>
          </div>
        </div>

        <button
          style={{
            background: "#f59e0b",
            color: "#0a1628",
            border: "none",
            borderRadius: "8px",
            padding: "11px 28px",
            fontWeight: 700,
            fontSize: "14px",
            cursor: "pointer",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.background = "#d97706")}
          onMouseLeave={(e) => (e.target.style.background = "#f59e0b")}
        >
          View More →
        </button>
      </div>

      {/* Right: real image */}
      <div
        style={{
          flex: "1 1 340px",
          position: "relative",
          minHeight: "300px",
          overflow: "hidden",
        }}
      >
        {/* Skeleton loader */}
        {!imgLoaded && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(90deg, #1e3a5f 25%, #243f6a 50%, #1e3a5f 75%)",
              backgroundSize: "200% 100%",
              animation: "shimmer 1.4s infinite",
            }}
          />
        )}

        <img
          src={service.image}
          alt={service.title}
          onLoad={() => setImgLoaded(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            opacity: imgLoaded ? 1 : 0,
            transition: "opacity 0.4s ease",
            position: "absolute",
            inset: 0,
          }}
        />

        {/* Gradient overlay on image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, rgba(10,22,40,0.55) 0%, rgba(10,22,40,0.1) 60%, transparent 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Service label badge on image */}
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            right: "20px",
            background: "rgba(10,22,40,0.75)",
            backdropFilter: "blur(6px)",
            border: "1px solid rgba(245,158,11,0.4)",
            borderRadius: "10px",
            padding: "8px 14px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span style={{ color: "#f59e0b", fontWeight: 700, fontSize: "13px" }}>{service.title}</span>
        </div>
      </div>
    </div>
  );
}

// ── Booking Form ─────────────────────────────────────────────────────────────
function BookingForm() {
  const [form, setForm] = useState({ from: "", to: "", type: "", date: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const inputSt = {
    width: "100%",
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1.5px solid #d1d5db",
    fontSize: "14px",
    outline: "none",
    background: "#fff",
  };

  const handleBook = (e) => {
    e.preventDefault();
    if (!form.from || !form.to || !form.type || !form.date) {
      alert("Please fill in all fields.");
      return;
    }
    alert(`Booking confirmed!\nFrom: ${form.from}\nTo: ${form.to}\nType: ${form.type}\nDate: ${form.date}`);
  };

  return (
    <form onSubmit={handleBook}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
        <div style={{ flex: "1 1 180px" }}>
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>
            From
          </label>
          <input style={inputSt} type="text" placeholder="Origin city" value={form.from} onChange={set("from")} />
        </div>
        <div style={{ flex: "1 1 180px" }}>
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>
            To
          </label>
          <input style={inputSt} type="text" placeholder="Destination city" value={form.to} onChange={set("to")} />
        </div>
        <div style={{ flex: "1 1 180px" }}>
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>
            Cargo type
          </label>
          <select style={inputSt} value={form.type} onChange={set("type")}>
            <option value="">Select type</option>
            <option>General Goods</option>
            <option>Refrigerated</option>
            <option>Heavy Machinery</option>
            <option>Hazardous Materials</option>
            <option>Furniture</option>
          </select>
        </div>
        <div style={{ flex: "1 1 160px" }}>
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>
            Pickup date
          </label>
          <input style={inputSt} type="date" value={form.date} onChange={set("date")} />
        </div>
        
        {/* <div style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end" }}>
          <button
            type="submit"
            style={{
              background: "#f59e0b",
              color: "#0a1628",
              border: "none",
              borderRadius: "8px",
              padding: "10px 28px",
              fontWeight: 700,
              fontSize: "14px",
              cursor: "pointer",
              height: "42px",
              whiteSpace: "nowrap",
            }}
          >
            Get Quote →
            <NavLink/>
          </button>
        </div> */}

        <div style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end" }}>
  <NavLink to="/quote" style={{ textDecoration: "none" }}>
    <button
      type="submit"
      style={{
        background: "#f59e0b",
        color: "#0a1628",
        border: "none",
        borderRadius: "8px",
        padding: "10px 28px",
        fontWeight: 700,
        fontSize: "14px",
        cursor: "pointer",
        height: "42px",
        whiteSpace: "nowrap",
      }}
    >
      Get Quote →
    </button>
  </NavLink>
</div>
      </div>
    </form>
  );
}

// ── Hero Carousel ─────────────────────────────────────────────────────────────
const heroSlides = [
  {
    image: "https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=1400",
    label: "Road Freight",
    tag: "Nationwide Trucking",
  },
  {
    image: "https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg?auto=compress&cs=tinysrgb&w=1400",
    label: "Air Cargo",
    tag: "Express Delivery",
  },
  {
    image: "https://images.pexels.com/photos/906982/pexels-photo-906982.jpeg?auto=compress&cs=tinysrgb&w=1400",
    label: "Sea Freight",
    tag: "Global Shipping",
  },
  {
    image: "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1400",
    label: "Warehousing",
    tag: "Smart Storage",
  },
  {
    image: "https://images.pexels.com/photos/7363032/pexels-photo-7363032.jpeg?auto=compress&cs=tinysrgb&w=1400",
    label: "Last Mile",
    tag: "Door-to-Door",
  },
];

function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [transitioning, setTransitioning] = useState(false);
  const timerRef = useRef(null);

  const goTo = (idx) => {
    if (transitioning || idx === current) return;
    setPrev(current);
    setCurrent(idx);
    setTransitioning(true);
    setTimeout(() => { setPrev(null); setTransitioning(false); }, 900);
  };

  const next = () => goTo((current + 1) % heroSlides.length);
  const prev2 = () => goTo((current - 1 + heroSlides.length) % heroSlides.length);

  // Auto-advance every 4.5s
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent((c) => {
        const n = (c + 1) % heroSlides.length;
        setPrev(c);
        setTransitioning(true);
        setTimeout(() => { setPrev(null); setTransitioning(false); }, 900);
        return n;
      });
    }, 4500);
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <style>{`
        @keyframes zoomIn {
          from { transform: scale(1.08); opacity: 0; }
          to   { transform: scale(1);    opacity: 1; }
        }
        @keyframes fadeOut {
          from { opacity: 1; }
          to   { opacity: 0; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-content-anim {
          animation: slideUp 0.7s ease both;
        }
      `}</style>

      {/* Background images stack */}
      {heroSlides.map((slide, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            animation:
              i === current
                ? "zoomIn 0.9s ease forwards"
                : i === prev
                ? "fadeOut 0.9s ease forwards"
                : "none",
            opacity: i === current ? 1 : i === prev ? 1 : 0,
            zIndex: i === current ? 2 : i === prev ? 1 : 0,
          }}
        />
      ))}

      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(5,12,25,0.55) 0%, rgba(5,12,25,0.65) 60%, rgba(5,12,25,0.85) 100%)",
          zIndex: 3,
        }}
      />

      {/* Slide label tag — bottom left */}
      <div
        key={`tag-${current}`}
        style={{
          position: "absolute",
          bottom: "100px",
          left: "40px",
          zIndex: 5,
          animation: "slideUp 0.6s ease both",
        }}
      >
        <span
          style={{
            background: "#f59e0b",
            color: "#0a1628",
            fontWeight: 800,
            fontSize: "12px",
            padding: "4px 12px",
            borderRadius: "4px",
            letterSpacing: "1px",
            textTransform: "uppercase",
          }}
        >
          {heroSlides[current].tag}
        </span>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", marginTop: "6px", fontWeight: 500 }}>
          {heroSlides[current].label}
        </p>
      </div>

      {/* Hero content */}
      <div
        key={`content-${current}`}
        className="hero-content-anim"
        style={{
          position: "relative",
          zIndex: 4,
          padding: "7rem 1.5rem 3rem",
          maxWidth: "900px",
          width: "100%",
        }}
      >
        <span
          style={{
            display: "inline-block",
            background: "rgba(245,158,11,0.18)",
            color: "#f59e0b",
            border: "1px solid rgba(245,158,11,0.35)",
            borderRadius: "20px",
            padding: "5px 18px",
            fontSize: "13px",
            fontWeight: 600,
            marginBottom: "20px",
            letterSpacing: "0.5px",
          }}
        >
          🚀 India's Fastest Growing Logistics Network
        </span>

        <h1
          style={{
            fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.08,
            marginBottom: "1.2rem",
            textShadow: "0 2px 20px rgba(0,0,0,0.4)",
          }}
        >
          Move Anything,{" "}
          <span style={{ color: "#f59e0b" }}>Anywhere,</span>{" "}
          Anytime
        </h1>

        <p
          style={{
            fontSize: "clamp(15px, 2vw, 18px)",
            color: "rgba(255,255,255,0.78)",
            maxWidth: "560px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.75,
          }}
        >
          From a single parcel to full container loads — SwiftMove delivers on time, every time, with live GPS tracking and dedicated support.
        </p>

        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center", marginBottom: "3.5rem" }}>
          <a
            href="#booking"
            style={{
              background: "#f59e0b",
              color: "#0a1628",
              padding: "14px 34px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: 800,
              fontSize: "15px",
              boxShadow: "0 4px 20px rgba(245,158,11,0.4)",
            }}
          >
            Book a Shipment
          </a>
          <a
            href="#services"
            style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(8px)",
              color: "#fff",
              padding: "14px 34px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "15px",
              border: "1.5px solid rgba(255,255,255,0.35)",
            }}
          >
            Our Services
          </a>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
          <StatCard value="12K+" label="Deliveries monthly" icon="📦" />
          <StatCard value="98.6%" label="On-time rate" icon="⏱️" />
          <StatCard value="340+" label="Cities covered" icon="🗺️" />
          <StatCard value="24/7" label="Customer support" icon="🎧" />
        </div>
      </div>

      {/* Dot indicators */}
      <div
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "8px",
          zIndex: 5,
        }}
      >
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              width: i === current ? "28px" : "8px",
              height: "8px",
              borderRadius: "4px",
              border: "none",
              background: i === current ? "#f59e0b" : "rgba(255,255,255,0.4)",
              cursor: "pointer",
              padding: 0,
              transition: "all 0.35s ease",
            }}
          />
        ))}
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={prev2}
        style={{
          position: "absolute",
          left: "20px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 5,
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(6px)",
          border: "1px solid rgba(255,255,255,0.2)",
          color: "#fff",
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          fontSize: "20px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(245,158,11,0.5)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.12)")}
      >
        ‹
      </button>
      <button
        onClick={next}
        style={{
          position: "absolute",
          right: "20px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 5,
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(6px)",
          border: "1px solid rgba(255,255,255,0.2)",
          color: "#fff",
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          fontSize: "20px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(245,158,11,0.5)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.12)")}
      >
        ›
      </button>
    </section>
  );
}

// ── Home Page ────────────────────────────────────────────────────────────────
export default function Home() {
  const services = [
    {
      icon: "🚛", title: "Road Freight",
      desc: "Full-load and part-load trucking across all major routes with real-time GPS tracking and dedicated drivers.",
      features: ["Timely Delivery", "Live GPS Tracking", "Secure Packaging", "Nationwide Coverage"],
      stat: "340+", statLabel: "Cities covered",
      image: "https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      icon: "✈️", title: "Air Cargo",
      desc: "Express air freight for time-critical shipments to over 150 domestic and international destinations.",
      features: ["Same-day Dispatch", "Priority Handling", "Customs Clearance", "Door-to-Door"],
      stat: "150+", statLabel: "Destinations",
      image: "https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      icon: "🚢", title: "Sea Freight",
      desc: "Cost-effective FCL and LCL ocean shipping with port-to-door delivery and full documentation support.",
      features: ["FCL & LCL Options", "Port-to-Door", "Documentation Support", "Cargo Insurance"],
      stat: "50+", statLabel: "Port connections",
      image: "https://images.pexels.com/photos/906982/pexels-photo-906982.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      icon: "🏭", title: "Warehousing",
      desc: "Secure, climate-controlled storage facilities with real-time inventory management and order fulfilment.",
      features: ["Climate Controlled", "24/7 CCTV Security", "Inventory Management", "Pick & Pack"],
      stat: "2M+", statLabel: "Sq. ft. storage",
      image: "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      icon: "📦", title: "Last Mile",
      desc: "Fast, reliable last-mile delivery directly to your customer's doorstep with proof of delivery.",
      features: ["Proof of Delivery", "Flexible Slots", "Returns Handling", "Real-time Updates"],
      stat: "98.6%", statLabel: "On-time rate",
      image: "https://images.pexels.com/photos/7363032/pexels-photo-7363032.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      icon: "🏠", title: "Household Shifting",
      desc: "Professional packing, loading, and moving services for households relocating across cities.",
      features: ["Expert Packing", "Fragile Item Care", "Insurance Covered", "Unpacking Support"],
      stat: "10K+", statLabel: "Homes moved",
      image: "https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      icon: "🚗", title: "Car Carrier",
      desc: "Safe and secure car transportation across India using enclosed and open carrier services.",
      features: ["Enclosed Carriers", "Zero Damage Policy", "Door Pickup", "Real-time Tracking"],
      stat: "5K+", statLabel: "Vehicles moved",
      image: "https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
    {
      icon: "🔗", title: "Supply Chain",
      desc: "End-to-end supply chain solutions designed around your business needs and delivery timelines.",
      features: ["Custom Solutions", "Multi-modal Logistics", "Analytics Dashboard", "Dedicated Manager"],
      stat: "2000+", statLabel: "Business clients",
      image: "https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=900",
    },
  ];

  const [activeService, setActiveService] = useState(services[0]);
  const detailRef = useRef(null);

  const handleServiceClick = (s) => {
    setActiveService(s);
    setTimeout(() => {
      if (detailRef.current) {
        detailRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 50);
  };

  const testimonials = [
    { name: "Anil Sharma", role: "Operations Head, TechMart", text: "SwiftMove cut our delivery times by 40%. Tracking is seamless and the team is always responsive.", avatar: "AS" },
    { name: "Priya Mehta", role: "Founder, FreshBite Co.", text: "Our refrigerated goods arrive in perfect condition every single time. Exceptional cold-chain service.", avatar: "PM" },
    { name: "Rahul Joshi", role: "Logistics Manager, BuildIt", text: "Handled our heavy machinery shipment with zero damage. Professional from pickup to delivery.", avatar: "RJ" },
  ];

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", overflowX: "hidden" }}>
      <Navbar />

      {/* ── Hero with Carousel Background ── */}
      <HeroCarousel />

      {/* ── Booking Form ── */}
      <section
        id="booking"
        style={{
          background: "#f8fafc",
          padding: "3rem 1.5rem",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#0a1628", marginBottom: "1.5rem" }}>
            📋 Get an instant quote
          </h2>
          <div
            style={{
              background: "#fff",
              borderRadius: "14px",
              border: "1px solid #e5e7eb",
              padding: "1.75rem",
              boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
            }}
          >
            <BookingForm />
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" style={{ padding: "5rem 1.5rem", background: "#f8fafc" }}>
        <style>{`
          @keyframes fadeSlide {
            from { opacity: 0; transform: translateY(12px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes shimmer {
            0%   { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
        `}</style>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <p style={{ textAlign: "center", color: "#f59e0b", fontWeight: 700, fontSize: "13px", letterSpacing: "1px", marginBottom: "8px" }}>
            WHAT WE OFFER
          </p>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, color: "#0a1628", marginBottom: "2.5rem" }}>
            End-to-end transport solutions
          </h2>

          {/* Tile grid */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
            {services.map((s) => (
              <ServiceCard
                key={s.title}
                icon={s.icon}
                title={s.title}
                active={activeService?.title === s.title}
                onClick={() => handleServiceClick(s)}
              />
            ))}
          </div>

          {/* Detail panel */}
          <div ref={detailRef}>
            <ServiceDetail service={activeService} />
          </div>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section style={{ background: "#0a1628", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "3rem", alignItems: "center" }}>
          <div style={{ flex: "1 1 300px" }}>
            <p style={{ color: "#f59e0b", fontWeight: 700, fontSize: "13px", letterSpacing: "1px", marginBottom: "10px" }}>WHY SWIFTMOVE</p>
            <h2 style={{ color: "#fff", fontSize: "clamp(1.6rem, 4vw, 2.2rem)", fontWeight: 800, lineHeight: 1.2, marginBottom: "1.25rem" }}>
              Built for businesses that can't afford delays
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "15px", lineHeight: 1.7 }}>
              We've built our network around reliability — GPS-tracked fleets, vetted drivers, and a support team that answers in under 60 seconds.
            </p>
          </div>
          <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {[
              ["🛰️", "Live GPS tracking", "Know exactly where your shipment is at every moment."],
              ["🔒", "Cargo insurance", "All shipments covered up to ₹50 lakh as standard."],
              ["📞", "60-second support", "Dedicated account manager, not a chatbot."],
              ["♻️", "Green fleet", "30% of our fleet runs on CNG and EV — carbon-conscious logistics."],
            ].map(([icon, title, desc]) => (
              <div
                key={title}
                style={{
                  display: "flex",
                  gap: "14px",
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: "10px",
                  padding: "1rem 1.25rem",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <span style={{ fontSize: "22px", flexShrink: 0 }}>{icon}</span>
                <div>
                  <p style={{ color: "#fff", fontWeight: 700, fontSize: "14px", margin: "0 0 3px" }}>{title}</p>
                  <p style={{ color: "#64748b", fontSize: "13px", margin: 0 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={{ background: "#f8fafc", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <p style={{ textAlign: "center", color: "#f59e0b", fontWeight: 700, fontSize: "13px", letterSpacing: "1px", marginBottom: "8px" }}>
            CUSTOMER STORIES
          </p>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.5rem, 4vw, 2.2rem)", fontWeight: 800, color: "#0a1628", marginBottom: "3rem" }}>
            Trusted by 2,000+ businesses
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
            {testimonials.map((t) => (
              <div
                key={t.name}
                style={{
                  background: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "14px",
                  padding: "1.75rem",
                  flex: "1 1 260px",
                  maxWidth: "320px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                }}
              >
                <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "14px" }}>
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "50%",
                      background: "#0a1628",
                      color: "#f59e0b",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 800,
                      fontSize: "14px",
                      flexShrink: 0,
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: "14px", margin: 0, color: "#0a1628" }}>{t.name}</p>
                    <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>{t.role}</p>
                  </div>
                </div>
                <p style={{ fontSize: "14px", color: "#374151", lineHeight: 1.65, margin: 0 }}>"{t.text}"</p>
                <div style={{ marginTop: "12px", color: "#f59e0b", fontSize: "14px" }}>★★★★★</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section
        style={{
          background: "#f59e0b",
          padding: "4rem 1.5rem",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 900, color: "#0a1628", marginBottom: "12px" }}>
          Ready to ship smarter?
        </h2>
        <p style={{ color: "#78350f", fontSize: "16px", marginBottom: "2rem" }}>
          Join thousands of businesses that trust SwiftMove for every delivery.
        </p>
        <a
          href="#booking"
          style={{
            background: "#0a1628",
            color: "#fff",
            padding: "14px 36px",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: 800,
            fontSize: "15px",
          }}
        >
          Start for free →
        </a>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: "#060e1c", padding: "3rem 1.5rem 2rem", color: "#64748b" }}>
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "2rem",
            justifyContent: "space-between",
            marginBottom: "2rem",
          }}
        >
          <div style={{ flex: "1 1 200px" }}>
            <p style={{ color: "#fff", fontWeight: 800, fontSize: "18px", marginBottom: "10px" }}>
              🚛 Swift<span style={{ color: "#f59e0b" }}>Move</span>
            </p>
            <p style={{ fontSize: "13px", lineHeight: 1.7 }}>
              India's most reliable transport and logistics partner, delivering across 340+ cities.
            </p>
          </div>
          {[
            { title: "Services", links: ["Road Freight", "Air Cargo", "Sea Freight", "Warehousing"] },
            { title: "Company", links: ["About Us", "Careers", "Press", "Contact"] },
            { title: "Support", links: ["Track Shipment", "Get Quote", "FAQs", "Help Center"] },
          ].map((col) => (
            <div key={col.title} style={{ flex: "1 1 140px" }}>
              <p style={{ color: "#fff", fontWeight: 700, fontSize: "14px", marginBottom: "12px" }}>{col.title}</p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {col.links.map((l) => (
                  <li key={l} style={{ marginBottom: "8px" }}>
                    <a href="#" style={{ color: "#64748b", textDecoration: "none", fontSize: "13px" }}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            paddingTop: "1.5rem",
            textAlign: "center",
            fontSize: "12px",
          }}
        >
          © 2026 SwiftMove Logistics Pvt. Ltd. All rights reserved.
        </div>
      </footer>
    </div>
  );
}