import { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════════════════════════
   BOOKFLOW — ULTRA PREMIUM BOOKING PLATFORM
   Luxury Dark × Cinematic Animations × Editorial Layout
═══════════════════════════════════════════════════════════════ */

const SUPERADMIN_CREDS = { email: "Ian.nunez206@gmail.com", password: "Jafetvx7_" };

/* ── DATA ── */
const DB = {
  businesses: [
    {
      id: "bladesbarber", slug: "bladesbarber", name: "Blades", fullName: "Blades Barber Co.",
      tagline: "Precision. Style. Mastery.", headline: "Where Every Cut\nTells a Story",
      category: "Barbería", emoji: "✦", active: true,
      accent: "#D4AF37", accentRgb: "212,175,55",
      heroImg: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&q=80",
      services: [
        { id:"sv1", name:"Classic Cut", price:280, duration:30, desc:"Timeless precision cut", icon:"✂" },
        { id:"sv2", name:"Cut & Beard", price:480, duration:60, desc:"The full gentleman experience", icon:"◈" },
        { id:"sv3", name:"Fade Master", price:380, duration:45, desc:"Flawless gradient technique", icon:"◉" },
        { id:"sv4", name:"Hair Ritual", price:220, duration:30, desc:"Deep scalp treatment", icon:"✦" },
      ],
      staff: [
        { id:"s1", name:"Carlos M.", title:"Master Barber", emoji:"◈", rating:4.9, cuts:1240 },
        { id:"s2", name:"Andrés T.", title:"Senior Stylist", emoji:"◉", rating:4.8, cuts:860 },
        { id:"s3", name:"Luis H.", title:"Fade Specialist", emoji:"✦", rating:4.7, cuts:620 },
      ],
      gallery: [
        "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80",
        "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80",
        "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&q=80",
        "https://images.unsplash.com/photo-1634302086687-ebe46e31a89f?w=600&q=80",
        "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80",
      ],
      reviews: [
        { name:"Marco A.", text:"Walked in average, walked out transformed. Carlos is an absolute artist.", stars:5 },
        { name:"Roberto G.", text:"The atmosphere alone is worth it. Best barber shop experience in the city.", stars:5 },
        { name:"Diego M.", text:"They don't just cut hair — they sculpt confidence.", stars:5 },
      ],
      schedule: { Mon:["09:00","09:30","10:00","10:30","11:00","14:00","14:30","15:00","15:30","16:00","17:00"],Tue:["09:00","10:00","10:30","11:00","14:00","14:30","15:00","16:00","17:00"],Wed:["09:00","09:30","10:00","11:00","14:00","15:00","15:30","16:00","17:00","17:30"],Thu:["09:00","10:00","11:00","14:00","14:30","15:00","16:00","17:00"],Fri:["09:00","09:30","10:00","10:30","11:00","14:00","15:00","15:30","16:00","17:00"],Sat:["10:00","10:30","11:00","11:30","12:00"],Sun:[] },
      bookings: [
        { id:"b1", client:"Juan Pérez", service:"Classic Cut", staff:"Carlos M.", date:"2026-03-12", time:"10:00", status:"confirmed", phone:"55 1234 5678" },
        { id:"b2", client:"Miguel López", service:"Fade Master", staff:"Andrés T.", date:"2026-03-12", time:"11:00", status:"pending", phone:"55 2345 6789" },
        { id:"b3", client:"Sofía R.", service:"Cut & Beard", staff:"Carlos M.", date:"2026-03-13", time:"14:00", status:"confirmed", phone:"55 3456 7890" },
      ],
      admin: { email:"admin@bladesbarber.com", password:"blades2026" },
    },
    {
      id: "dentalcare", slug: "dentalcare", name: "Dental", fullName: "DentalCare Studio",
      tagline: "Smiles Engineered to Perfection.", headline: "Your Perfect\nSmile Awaits",
      category: "Odontología", emoji: "◎", active: true,
      accent: "#007FFF", accentRgb: "0,127,255",
      heroImg: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1200&q=80",
      services: [
        { id:"sv1", name:"Deep Cleaning", price:900, duration:60, desc:"Professional prophylaxis & polish", icon:"◎" },
        { id:"sv2", name:"LED Whitening", price:2800, duration:90, desc:"4 shade lift in one session", icon:"✦" },
        { id:"sv3", name:"Consultation", price:600, duration:30, desc:"Full diagnosis & X-ray", icon:"◈" },
        { id:"sv4", name:"Orthodontics", price:1400, duration:45, desc:"Assessment & treatment plan", icon:"◉" },
      ],
      staff: [
        { id:"s1", name:"Dra. Ana G.", title:"General Dentist", emoji:"◎", rating:4.9, cuts:1680 },
        { id:"s2", name:"Dr. Pablo R.", title:"Orthodontist", emoji:"◈", rating:4.8, cuts:940 },
      ],
      gallery: [
        "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80",
        "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&q=80",
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80",
        "https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=600&q=80",
      ],
      reviews: [
        { name:"Laura M.", text:"Dr. García changed my smile and my confidence entirely. Worth every penny.", stars:5 },
        { name:"Fernando R.", text:"State-of-the-art clinic. I finally don't dread dentist appointments.", stars:5 },
      ],
      schedule: { Mon:["08:00","08:30","09:00","09:30","10:00","15:00","15:30","16:00","17:00","18:00"],Tue:["08:00","09:00","10:00","11:00","15:00","16:00","17:00","18:00"],Wed:["08:00","09:00","10:00","15:00","15:30","16:00","17:00","18:00"],Thu:["09:00","10:00","11:00","15:00","16:00","17:00","18:00"],Fri:["08:00","09:00","10:00","11:00","15:00","16:00","17:00"],Sat:["09:00","10:00","11:00","12:00"],Sun:[] },
      bookings: [
        { id:"b1", client:"Patricia S.", service:"Deep Cleaning", staff:"Dra. Ana G.", date:"2026-03-12", time:"09:00", status:"confirmed", phone:"55 4567 8901" },
      ],
      admin: { email:"admin@dentalcare.com", password:"dental2026" },
    },
    {
      id: "gymfit", slug: "gymfit", name: "GymFit", fullName: "GymFit Elite",
      tagline: "Forge Your Best Version.", headline: "Beyond Limits.\nBeyond Ordinary.",
      category: "Fitness", emoji: "◉", active: true,
      accent: "#3DA9FF", accentRgb: "61,169,255",
      heroImg: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80",
      services: [
        { id:"sv1", name:"Personal Training", price:700, duration:60, desc:"1-on-1 certified coach session", icon:"◉" },
        { id:"sv2", name:"Spinning Class", price:220, duration:45, desc:"High-intensity cardio cycling", icon:"◈" },
        { id:"sv3", name:"Yoga Flow", price:260, duration:60, desc:"Mobility & mindfulness", icon:"✦" },
        { id:"sv4", name:"Box Training", price:380, duration:60, desc:"Functional boxing & HIIT", icon:"◎" },
      ],
      staff: [
        { id:"s1", name:"Coach Ramiro", title:"Head Trainer", emoji:"◉", rating:5.0, cuts:2030 },
        { id:"s2", name:"Coach Valeria", title:"Yoga & Wellness", emoji:"✦", rating:4.9, cuts:1250 },
        { id:"s3", name:"Coach Beto", title:"Box & HIIT", emoji:"◎", rating:4.8, cuts:780 },
      ],
      gallery: [
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80",
        "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80",
        "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80",
        "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=80",
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
      ],
      reviews: [
        { name:"Alejandro V.", text:"Ramiro rewired my entire approach to fitness. 3 months in and I'm unrecognizable.", stars:5 },
        { name:"Isabella R.", text:"The yoga sessions are meditative magic. Valeria is in a class of her own.", stars:5 },
      ],
      schedule: { Mon:["06:00","06:30","07:00","08:00","17:00","18:00","18:30","19:00","20:00"],Tue:["06:00","07:00","08:00","17:00","18:00","19:00","20:00"],Wed:["06:00","07:00","08:00","17:00","18:00","18:30","19:00","20:00"],Thu:["06:00","07:00","08:00","17:00","18:00","19:00","20:00"],Fri:["06:00","07:00","08:00","17:00","18:00","19:00","20:00"],Sat:["08:00","09:00","10:00","11:00","12:00"],Sun:["09:00","10:00","11:00"] },
      bookings: [
        { id:"b1", client:"Mateo C.", service:"Personal Training", staff:"Coach Ramiro", date:"2026-03-12", time:"07:00", status:"confirmed", phone:"55 5678 9012" },
        { id:"b2", client:"Camila V.", service:"Yoga Flow", staff:"Coach Valeria", date:"2026-03-13", time:"09:00", status:"confirmed", phone:"55 6789 0123" },
      ],
      admin: { email:"admin@gymfit.com", password:"gym2026" },
    },
  ]
};

/* ── ROUTE SYSTEM ── */
// Routes: "" = home | "/:slug" = business | "/admin" = super admin login | "/:slug/admin" = biz admin login
function useRouter() {
  const [route, setRoute] = useState({ path: "", params: {} });
  const navigate = useCallback((path, params = {}) => setRoute({ path, params }), []);
  return { route, navigate };
}

/* ── UTILS ── */
const MONTHS = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const DKEYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const DLABELS = ["Do","Lu","Ma","Mi","Ju","Vi","Sá"];
const pad = n => String(n).padStart(2,"0");
const dateStr = (y,m,d) => `${y}-${pad(m+1)}-${pad(d)}`;
const today = (() => { const n=new Date(); return dateStr(n.getFullYear(),n.getMonth(),n.getDate()); })();
const fmtDate = ds => { const d=new Date(ds+"T12:00:00"); return `${DLABELS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`; };

/* ═══════════════════════════════════════════════════════════════
   GLOBAL CSS
═══════════════════════════════════════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Outfit:wght@300;400;500;600;700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

:root{
  --ink:#04040A;
  --ink2:#07070F;
  --surface:#0C0C18;
  --border:rgba(255,255,255,0.09);
  --muted:rgba(255,255,255,0.4);
  --text:#FFFFFF;
  --accent:#D4AF37;
  --accent-rgb:212,175,55;
  --blue:#007FFF;
  --blue-rgb:0,127,255;
  --blue-bright:#3DA9FF;
  --r:14px;
  --ease:cubic-bezier(.4,0,.2,1);
}

html{scroll-behavior:smooth}
body{font-family:'Outfit',sans-serif;background:var(--ink);color:var(--text);overflow-x:hidden;line-height:1.6}
h1,h2,h3{font-family:'Playfair Display',serif;line-height:1.1}

::-webkit-scrollbar{width:4px}
::-webkit-scrollbar-track{background:var(--ink)}
::-webkit-scrollbar-thumb{background:var(--accent);border-radius:2px}

/* ── Cursor ── */
.cursor{position:fixed;width:12px;height:12px;background:var(--accent);border-radius:50%;pointer-events:none;z-index:99999;transform:translate(-50%,-50%);transition:width .2s,height .2s,opacity .2s;mix-blend-mode:difference}
.cursor.big{width:40px;height:40px;opacity:.6}

/* ── Noise overlay ── */
.noise-overlay{position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");pointer-events:none;z-index:9998}

/* ── Typography ── */
.display{font-family:'Bebas Neue',sans-serif;letter-spacing:.02em;line-height:.95}
.serif{font-family:'Playfair Display',serif}
.sans{font-family:'Outfit',sans-serif}

/* ── Animations ── */
@keyframes fadeUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes scaleReveal{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:scale(1)}}
@keyframes slideRight{from{opacity:0;transform:translateX(-32px)}to{opacity:1;transform:translateX(0)}}
@keyframes slideLeft{from{opacity:0;transform:translateX(32px)}to{opacity:1;transform:translateX(0)}}
@keyframes shimmer{0%,100%{opacity:.4}50%{opacity:1}}
@keyframes rotate{to{transform:rotate(360deg)}}
@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(var(--accent-rgb),.4)}50%{box-shadow:0 0 0 16px rgba(var(--accent-rgb),0)}}
@keyframes glowLine{0%{transform:scaleX(0);transform-origin:left}100%{transform:scaleX(1);transform-origin:left}}
@keyframes countUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}

.anim-fadeUp{animation:fadeUp .7s var(--ease) both}
.anim-fadeIn{animation:fadeIn .5s ease both}
.anim-scale{animation:scaleReveal .5s var(--ease) both}
.anim-slideRight{animation:slideRight .6s var(--ease) both}
.anim-slideLeft{animation:slideLeft .6s var(--ease) both}

/* ── Surface / Glass ── */
.glass{
  background:rgba(255,255,255,0.04);
  backdrop-filter:blur(20px);
  border:1px solid var(--border);
  border-radius:var(--r);
}
.card-lift{transition:transform .35s var(--ease),box-shadow .35s var(--ease),border-color .35s}
.card-lift:hover{transform:translateY(-6px);box-shadow:0 24px 48px rgba(0,0,0,.5),0 0 0 1px rgba(0,127,255,.15),0 8px 32px rgba(0,127,255,.08)}

/* ── Buttons ── */
.btn{
  font-family:'Outfit',sans-serif;font-weight:600;font-size:14px;
  border:none;cursor:pointer;border-radius:8px;
  display:inline-flex;align-items:center;gap:8px;
  transition:all .3s var(--ease);letter-spacing:.3px;
  padding:13px 28px;white-space:nowrap;
}
.btn-gold{
  background:linear-gradient(135deg,#D4AF37,#FFD966);
  color:#0a0800;font-weight:700;
}
.btn-gold:hover{transform:translateY(-2px);box-shadow:0 12px 36px rgba(212,175,55,.45);filter:brightness(1.08)}
.btn-outline{
  background:transparent;
  border:1.5px solid rgba(0,127,255,.55);
  color:#3DA9FF;
}
.btn-outline:hover{background:rgba(0,127,255,.1);border-color:#3DA9FF;box-shadow:0 0 20px rgba(0,127,255,.2)}
.btn-ghost{
  background:rgba(255,255,255,.06);
  border:1px solid var(--border);
  color:rgba(255,255,255,.7);
}
.btn-ghost:hover{background:rgba(255,255,255,.1);color:#fff}
.btn-danger{background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.25);color:#ef4444}
.btn-danger:hover{background:rgba(239,68,68,.2)}
.btn-success{background:rgba(74,222,128,.1);border:1px solid rgba(74,222,128,.25);color:#4ade80}
.btn-success:hover{background:rgba(74,222,128,.18)}
.btn-lg{padding:17px 44px;font-size:16px;border-radius:10px}
.btn-sm{padding:8px 16px;font-size:13px;border-radius:6px}
.btn-icon{width:38px;height:38px;padding:0;justify-content:center;border-radius:50%}

/* ── Inputs ── */
.inp{
  background:rgba(255,255,255,.05);
  border:1.5px solid rgba(255,255,255,.1);
  border-radius:8px;color:var(--text);
  font-family:'Outfit',sans-serif;font-size:15px;
  padding:12px 16px;width:100%;outline:none;
  transition:border-color .25s,background .25s;
}
.inp:focus{border-color:#007FFF;background:rgba(0,127,255,.04);box-shadow:0 0 0 3px rgba(0,127,255,.08)}
.inp::placeholder{color:rgba(255,255,255,.25)}
.inp-label{font-size:11px;font-weight:600;color:rgba(255,255,255,.4);letter-spacing:1px;text-transform:uppercase;display:block;margin-bottom:7px}

/* ── Nav ── */
.topnav{
  position:fixed;top:0;left:0;right:0;z-index:500;
  padding:0 48px;height:72px;
  display:flex;align-items:center;justify-content:space-between;
  transition:background .4s,backdrop-filter .4s,border-color .4s;
}
.topnav.scrolled{background:rgba(8,8,16,.88);backdrop-filter:blur(24px);border-bottom:1px solid var(--border)}
.nav-logo{display:flex;align-items:center;gap:10px;cursor:pointer;text-decoration:none}
.nav-links{display:flex;gap:36px;list-style:none}
.nav-links a{color:rgba(255,255,255,.55);text-decoration:none;font-size:14px;font-weight:500;transition:color .2s;letter-spacing:.3px}
.nav-links a:hover{color:#fff;text-shadow:0 0 12px rgba(255,255,255,.4)}

/* ── Status badges ── */
.badge{display:inline-flex;align-items:center;gap:5px;padding:4px 12px;border-radius:100px;font-size:11px;font-weight:600;letter-spacing:.5px}
.badge-confirmed{background:rgba(74,222,128,.1);color:#4ade80;border:1px solid rgba(74,222,128,.25)}
.badge-pending{background:rgba(251,191,36,.1);color:#fbbf24;border:1px solid rgba(251,191,36,.25)}
.badge-cancelled{background:rgba(239,68,68,.1);color:#ef4444;border:1px solid rgba(239,68,68,.25)}

/* ── Table ── */
.data-table{width:100%;border-collapse:collapse}
.data-table th{padding:12px 18px;text-align:left;font-size:11px;font-weight:600;color:rgba(255,255,255,.3);letter-spacing:1px;text-transform:uppercase;border-bottom:1px solid var(--border)}
.data-table td{padding:16px 18px;border-bottom:1px solid rgba(255,255,255,.04);vertical-align:middle}
.data-table tr:hover td{background:rgba(255,255,255,.02)}

/* ── Marquee ── */
.marquee-wrap{overflow:hidden;border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:18px 0}
.marquee-inner{display:flex;gap:0;animation:marquee 28s linear infinite;width:max-content}
.marquee-item{padding:0 40px;font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:.08em;color:rgba(255,255,255,.12);white-space:nowrap}
.marquee-item span{color:rgba(0,127,255,.5)}

/* ── Calendar ── */
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}
.cal-hdr{text-align:center;font-size:11px;font-weight:600;color:rgba(255,255,255,.25);letter-spacing:.5px;padding:6px 0}
.cal-day{aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:8px;font-size:13px;font-weight:500;cursor:pointer;transition:all .2s var(--ease);border:1px solid transparent}
.cal-day.avail{background:rgba(0,127,255,.08);border-color:rgba(0,127,255,.25);color:#3DA9FF}
.cal-day.avail:hover{background:rgba(var(--accent-rgb),.18);transform:scale(1.12)}
.cal-day.sel{background:var(--accent)!important;color:#0a0800!important;font-weight:700;border-color:var(--accent);box-shadow:0 4px 16px rgba(var(--accent-rgb),.4)}
.cal-day.past{color:rgba(255,255,255,.15);cursor:not-allowed}
.cal-day.today{border-color:rgba(0,127,255,.6);color:#3DA9FF}
.cal-day.empty{cursor:default}

/* ── Time slots ── */
.slot{padding:10px;border-radius:7px;border:1.5px solid rgba(255,255,255,.08);cursor:pointer;font-size:13px;font-weight:500;text-align:center;transition:all .2s}
.slot:hover{border-color:#007FFF;color:#3DA9FF;box-shadow:0 0 12px rgba(0,127,255,.2)}
.slot.sel{background:var(--accent);color:#0a0800;font-weight:700;border-color:var(--accent);font-weight:700}
.slot.taken{opacity:.25;cursor:not-allowed;text-decoration:line-through}

/* ── Steps ── */
.steps{display:flex;align-items:center;gap:0;margin-bottom:36px}
.step-dot{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;transition:all .3s;flex-shrink:0}
.step-dot.done{background:var(--accent);color:#0a0800}
.step-dot.active{background:var(--accent);color:#0a0800;font-weight:700;box-shadow:0 0 0 5px rgba(var(--accent-rgb),.2);animation:pulse 2s infinite}
.step-dot.future{background:rgba(255,255,255,.08);color:rgba(255,255,255,.3)}
.step-line{flex:1;height:1px;background:rgba(255,255,255,.07)}
.step-line.done{background:linear-gradient(90deg,#007FFF,#3DA9FF)}
.step-lbl{font-size:10px;color:rgba(255,255,255,.35);letter-spacing:.5px;margin-top:5px;text-transform:uppercase;white-space:nowrap}
.step-lbl.active{color:#D4AF37}

/* ── Sidebar ── */
.sidebar{width:256px;background:#08080f;border-right:1px solid var(--border);padding:28px 16px;display:flex;flex-direction:column;gap:2px;min-height:100vh;flex-shrink:0}
.s-item{display:flex;align-items:center;gap:10px;padding:11px 14px;border-radius:8px;cursor:pointer;font-size:14px;font-weight:500;color:rgba(255,255,255,.5);border:none;background:none;width:100%;text-align:left;transition:all .2s var(--ease);letter-spacing:.2px}
.s-item:hover{background:rgba(255,255,255,.05);color:rgba(255,255,255,.85)}
.s-item.active{background:rgba(0,127,255,.1);color:#3DA9FF;border-left:2px solid #007FFF}
.s-section{font-size:10px;font-weight:600;letter-spacing:1.5px;color:rgba(255,255,255,.18);text-transform:uppercase;padding:16px 14px 6px;margin-top:8px}

/* ── Scrollbar hide ── */
.no-scroll{overflow:hidden}
.scroll-hide{-ms-overflow-style:none;scrollbar-width:none}
.scroll-hide::-webkit-scrollbar{display:none}

/* ── Modals ── */
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.82);backdrop-filter:blur(10px);z-index:1000;display:flex;align-items:center;justify-content:center;animation:fadeIn .3s ease;padding:20px}
.modal{background:#0e0e1c;border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:44px;width:100%;max-width:580px;max-height:90vh;overflow-y:auto;animation:scaleReveal .35s var(--ease);position:relative}
.modal::-webkit-scrollbar{width:4px}
.modal-x{position:absolute;top:18px;right:18px;background:rgba(255,255,255,.07);border:none;color:rgba(255,255,255,.5);width:34px;height:34px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s;font-size:17px}
.modal-x:hover{background:rgba(255,255,255,.14);color:#fff}

/* ── Admin url bar ── */
.url-bar{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:100px;padding:6px 16px 6px 10px;font-family:'Outfit',monospace;font-size:12px;color:rgba(255,255,255,.4)}
.url-bar span{color:var(--accent);font-weight:600}

/* ── Glow text ── */
.glow-text{text-shadow:0 0 60px rgba(212,175,55,.3),0 0 120px rgba(0,127,255,.12)}
.accent-text{color:var(--accent)}

/* ── Gallery slider ── */
.gallery-track{display:flex;gap:16px;overflow-x:auto;padding-bottom:8px;scroll-snap-type:x mandatory;cursor:grab}
.gallery-track:active{cursor:grabbing}
.gallery-track::-webkit-scrollbar{height:4px}
.gallery-slide{flex:0 0 280px;scroll-snap-align:start;border-radius:14px;overflow:hidden;aspect-ratio:4/5}
.gallery-slide img{width:100%;height:100%;object-fit:cover;transition:transform .5s var(--ease)}
.gallery-slide:hover img{transform:scale(1.05)}

/* ── Hero parallax text ── */
.hero-eyebrow{font-size:12px;font-weight:600;letter-spacing:2.5px;text-transform:uppercase;color:#3DA9FF;display:flex;align-items:center;gap:10px}
.hero-eyebrow::before{content:'';display:block;width:32px;height:1px;background:linear-gradient(90deg,#007FFF,#3DA9FF);box-shadow:0 0 8px rgba(0,127,255,.5)}

/* ── Divider ── */
.divider{height:1px;background:linear-gradient(90deg,transparent,rgba(0,127,255,.3),rgba(212,175,55,.3),transparent);margin:0}

/* ── Electric Blue Glow Utils ── */
.blue-glow{box-shadow:0 0 24px rgba(0,127,255,.35),0 0 48px rgba(0,127,255,.15)}
.gold-glow{box-shadow:0 0 24px rgba(212,175,55,.35),0 0 48px rgba(212,175,55,.12)}
.blue-text{color:#3DA9FF}
.white-text{color:#FFFFFF}

/* ── Topnav electric line ── */
.topnav.scrolled{border-bottom:1px solid rgba(0,127,255,.15)!important}

/* ── Blue accent for interactive focus ring ── */
*:focus-visible{outline:2px solid rgba(0,127,255,.6);outline-offset:2px;border-radius:4px}

/* ── Glowing border on glass ── */
.glass:hover{border-color:rgba(0,127,255,.18)}

/* ── Tooltip ── */
[data-tip]{position:relative}
[data-tip]::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);background:rgba(20,20,32,.95);color:#fff;padding:6px 12px;border-radius:6px;font-size:11px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s;border:1px solid var(--border)}
[data-tip]:hover::after{opacity:1}

/* ── Search bar ── */
.search-wrap{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.1);border-radius:100px;padding:0 20px;transition:border-color .25s}
.search-wrap:focus-within{border-color:rgba(var(--accent-rgb),.5)}
.search-wrap input{background:none;border:none;outline:none;color:var(--text);font-family:'Outfit',sans-serif;font-size:15px;padding:14px 0;flex:1}
.search-wrap input::placeholder{color:rgba(255,255,255,.25)}

/* ── Stat orb ── */
.stat-orb{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:28px;border-radius:20px;background:rgba(255,255,255,.03);border:1px solid var(--border);overflow:hidden}
.stat-orb::before{content:'';position:absolute;width:120px;height:120px;background:radial-gradient(circle,rgba(212,175,55,.1) 0%,rgba(0,127,255,.05) 50%,transparent 70%);top:50%;left:50%;transform:translate(-50%,-50%)}

/* ── Responsive ── */
@media(max-width:900px){
  .topnav{padding:0 24px}
  .hide-sm{display:none!important}
  .gallery-slide{flex:0 0 220px}
}
@media(max-width:640px){
  .topnav{padding:0 16px}
  .modal{padding:28px 22px}
}
`;

/* ═══════════════════════════════════════════════════════════════
   CURSOR COMPONENT
═══════════════════════════════════════════════════════════════ */
function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const move = e => { if(ref.current) { ref.current.style.left=e.clientX+"px"; ref.current.style.top=e.clientY+"px"; } };
    const over = () => ref.current?.classList.add("big");
    const out  = () => ref.current?.classList.remove("big");
    document.addEventListener("mousemove", move);
    document.querySelectorAll("a,button,[role='button']").forEach(el => { el.addEventListener("mouseenter", over); el.addEventListener("mouseleave", out); });
    return () => document.removeEventListener("mousemove", move);
  }, []);
  return <div ref={ref} className="cursor" />;
}

/* ═══════════════════════════════════════════════════════════════
   SVG ICONS
═══════════════════════════════════════════════════════════════ */
const Ico = ({ n, s=18, c="currentColor" }) => {
  const d = {
    search: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    calendar: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    clock: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    star: <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    check: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    x: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    chevL: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>,
    chevR: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
    logout: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
    edit: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    trash: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/></svg>,
    plus: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    img: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
    eye: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    eyeoff: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>,
    palette: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>,
    grid: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    crown: <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke="none"><path d="M2 19h20v2H2zM3 6l4.5 6L12 3l4.5 9L21 6v11H3z"/></svg>,
    arrow: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    phone: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.59 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.74-.74a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    building: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22V12h6v10M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01"/></svg>,
    settings: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>,
    sparkle: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3L9.5 9.5 3 12l6.5 2.5L12 21l2.5-6.5L21 12l-6.5-2.5z"/></svg>,
    lock: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  };
  return d[n] || null;
};

/* ═══════════════════════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════════════════════ */
export default function App() {
  const [businesses, setBusinesses] = useState(DB.businesses);
  const { route, navigate } = useRouter();
  const [session, setSession] = useState(null); // { type:'super'|'admin', bizId? }
  const [bookingBiz, setBookingBiz] = useState(null);

  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = CSS;
    document.head.appendChild(el);
    document.documentElement.style.cssText = "--accent:#D4AF37;--accent-rgb:212,175,55;";
    return () => document.head.removeChild(el);
  }, []);

  const setAccent = biz => {
    document.documentElement.style.setProperty("--accent", biz.accent);
    document.documentElement.style.setProperty("--accent-rgb", biz.accentRgb);
  };
  const resetAccent = () => {
    document.documentElement.style.setProperty("--accent", "#D4AF37");
    document.documentElement.style.setProperty("--accent-rgb", "212,175,55");
  };

  const goHome = () => { resetAccent(); navigate(""); setSession(null); };
  const goBiz = slug => { const b = businesses.find(x=>x.slug===slug); if(b){setAccent(b); navigate("biz",{slug}); } };
  const goAdmin = () => { resetAccent(); navigate("admin"); };
  const goBizAdmin = slug => { const b = businesses.find(x=>x.slug===slug); if(b){setAccent(b); navigate("bizAdmin",{slug}); } };

  const login = (email, pass) => {
    if(email===SUPERADMIN_CREDS.email && pass===SUPERADMIN_CREDS.password){
      setSession({type:"super"}); navigate("superadmin"); return true;
    }
    for(const b of businesses){
      if(b.admin.email===email && b.admin.password===pass){
        setSession({type:"admin",bizId:b.id}); setAccent(b); navigate("bizPanel",{slug:b.slug}); return true;
      }
    }
    return false;
  };

  const updBiz = (id, upd) => setBusinesses(p => p.map(b => b.id===id ? {...b,...upd} : b));
  const addBiz = biz => setBusinesses(p => [...p, biz]);

  const bizBySlug = slug => businesses.find(b=>b.slug===slug);
  const currentBiz = route.params?.slug ? bizBySlug(route.params.slug) : null;

  return (
    <>
      <Cursor />
      <div className="noise-overlay" />
      {route.path === "" && <HomePage businesses={businesses} onBiz={goBiz} onAdmin={goAdmin} />}
      {route.path === "biz" && currentBiz && <BizPage biz={currentBiz} onHome={goHome} onBook={()=>setBookingBiz(currentBiz)} onAdminHint={()=>goBizAdmin(currentBiz.slug)} />}
      {route.path === "admin" && <AdminGate onLogin={login} onHome={goHome} isSuperAdmin />}
      {route.path === "bizAdmin" && <AdminGate onLogin={login} onHome={goHome} bizSlug={route.params.slug} businesses={businesses} />}
      {route.path === "superadmin" && session?.type==="super" && <SuperAdmin businesses={businesses} onHome={goHome} onUpdate={updBiz} onAdd={addBiz} onViewBiz={goBiz} />}
      {route.path === "bizPanel" && session?.type==="admin" && <BizAdmin biz={bizBySlug(route.params.slug)} onHome={goHome} onUpdate={updBiz} />}
      {bookingBiz && <BookingModal biz={bookingBiz} onClose={()=>setBookingBiz(null)} onConfirm={bk=>{ updBiz(bookingBiz.id,{bookings:[...bookingBiz.bookings,{...bk,id:`b${Date.now()}`,status:"pending"}]}); }} businesses={businesses} />}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HOME PAGE
═══════════════════════════════════════════════════════════════ */
function HomePage({ businesses, onBiz, onAdmin }) {
  const [scrolled, setScrolled] = useState(false);
  const [search, setSearch] = useState("");
  const [featured, setFeatured] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    const s = () => setScrolled(window.scrollY>50);
    window.addEventListener("scroll",s);
    return () => window.removeEventListener("scroll",s);
  },[]);

  useEffect(() => {
    timerRef.current = setInterval(()=>setFeatured(p=>(p+1)%businesses.filter(b=>b.active).length), 5000);
    return () => clearInterval(timerRef.current);
  },[businesses]);

  const active = businesses.filter(b=>b.active);
  const filtered = search ? active.filter(b=> b.name.toLowerCase().includes(search.toLowerCase()) || b.fullName.toLowerCase().includes(search.toLowerCase()) || b.slug.toLowerCase().includes(search.toLowerCase()) || b.category.toLowerCase().includes(search.toLowerCase())) : active;
  const feat = active[featured] || active[0];

  return (
    <div style={{background:"var(--ink)",minHeight:"100vh"}}>
      {/* NAV */}
      <nav className={`topnav ${scrolled?"scrolled":""}`}>
        <div className="nav-logo">
          <div style={{width:34,height:34,background:"linear-gradient(135deg,var(--accent),#FFD966)",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,color:"#0a0800",fontWeight:900}}>B</div>
          <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,letterSpacing:".08em",color:"#fff"}}>BOOKFLOW</span>
        </div>
        <ul className="nav-links hide-sm">
          <li><a href="#businesses">Negocios</a></li>
          <li><a href="#categories">Categorías</a></li>
          <li><a href="#" onClick={e=>{e.preventDefault();onAdmin()}} style={{color:"rgba(255,255,255,.18)",fontSize:12}}>·</a></li>
        </ul>
        <button className="btn btn-outline btn-sm" onClick={onAdmin} style={{display:"none"}}>Login</button>
      </nav>

      {/* HERO — FULL BLEED FEATURED SLIDER */}
      <div style={{position:"relative",height:"100vh",overflow:"hidden",display:"flex",alignItems:"flex-end"}}>
        {/* Background */}
        <div key={feat.id} style={{position:"absolute",inset:0,animation:"fadeIn .8s ease"}}>
          <img src={feat.heroImg} alt="" style={{width:"100%",height:"100%",objectFit:"cover",filter:"brightness(.35) saturate(.8)"}} />
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(8,8,16,1) 0%,rgba(8,8,16,.5) 50%,transparent 100%)"}} />
          <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 60% 50%, rgba(${feat.accentRgb},.08) 0%, transparent 60%)`}} />
        </div>

        {/* Slider dots */}
        <div style={{position:"absolute",right:48,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",gap:10,zIndex:10}}>
          {active.map((b,i)=>(
            <button key={b.id} onClick={()=>{setFeatured(i);clearInterval(timerRef.current);}} style={{width:i===featured?28:6,height:6,borderRadius:3,background:i===featured?"var(--accent)":"rgba(255,255,255,.25)",border:"none",cursor:"pointer",transition:"all .4s var(--ease)",padding:0}} />
          ))}
        </div>

        {/* Content */}
        <div style={{position:"relative",zIndex:5,padding:"0 64px 80px",width:"100%",maxWidth:1200,margin:"0 auto"}}>
          <div key={feat.id} style={{animation:"fadeUp .8s var(--ease)"}}>
            <div className="hero-eyebrow" style={{marginBottom:20,color:`rgba(${feat.accentRgb},1)`}}>
              {feat.category} · Premium Experience
            </div>
            <h1 className="display glow-text" style={{fontSize:"clamp(72px,9vw,120px)",color:"#fff",marginBottom:24,whiteSpace:"pre-line"}}>
              {feat.headline}
            </h1>
            <p style={{fontSize:18,color:"rgba(255,255,255,.55)",maxWidth:480,marginBottom:40,lineHeight:1.7}}>{feat.tagline}</p>
            <div style={{display:"flex",gap:16,alignItems:"center"}}>
              <button className="btn btn-gold btn-lg" onClick={()=>onBiz(feat.slug)}>
                Explorar <Ico n="arrow" s={16} c="#04030a" />
              </button>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                {feat.staff.slice(0,3).map((s,i)=>(
                  <div key={s.id} style={{width:38,height:38,borderRadius:"50%",background:`rgba(${feat.accentRgb},.15)`,border:`2px solid rgba(${feat.accentRgb},.4)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,marginLeft:i>0?-12:0,zIndex:3-i}}>{s.emoji}</div>
                ))}
                <span style={{fontSize:13,color:"rgba(255,255,255,.45)",marginLeft:8}}>+{feat.staff[0].cuts.toLocaleString()} sesiones</span>
              </div>
            </div>
          </div>
        </div>

        {/* Featured name tag */}
        <div style={{position:"absolute",top:100,right:64,zIndex:5,textAlign:"right",animation:"slideLeft .8s var(--ease)"}}>
          <div style={{fontSize:11,letterSpacing:2,color:"rgba(255,255,255,.3)",marginBottom:6,textTransform:"uppercase"}}>Ahora viendo</div>
          <div className="display" style={{fontSize:42,color:`rgba(${feat.accentRgb},.9)`}}>{feat.name}</div>
        </div>
      </div>

      {/* MARQUEE */}
      <div className="marquee-wrap" style={{"--accent-rgb":feat.accentRgb}}>
        <div className="marquee-inner">
          {[...Array(3)].flatMap((_,i)=>["Barberías","Gimnasios","Dentistas","Spas","Tatuadores","Coaches","Consultorios","Estéticas"].map(c=>(
            <span key={`${i}-${c}`} className="marquee-item">{c} <span>✦</span> </span>
          )))}
        </div>
      </div>

      {/* SEARCH + BUSINESSES */}
      <section id="businesses" style={{padding:"100px 64px",maxWidth:1400,margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:56,flexWrap:"wrap",gap:24}}>
          <div>
            <p style={{color:"var(--accent)",fontSize:12,letterSpacing:2,textTransform:"uppercase",marginBottom:12}}>· Negocios en la plataforma</p>
            <h2 className="serif" style={{fontSize:"clamp(36px,4vw,56px)",lineHeight:1.05}}>Descubre <em>tu</em><br/>próxima experiencia</h2>
          </div>
          <div className="search-wrap" style={{width:320}}>
            <Ico n="search" s={18} c="rgba(255,255,255,.3)" />
            <input placeholder="Buscar por nombre o categoría..." value={search} onChange={e=>setSearch(e.target.value)} />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{textAlign:"center",padding:"80px 0",color:"rgba(255,255,255,.25)"}}>
            <div style={{fontSize:48,marginBottom:16}}>◎</div>
            <p style={{fontFamily:"'Playfair Display',serif",fontSize:22}}>No se encontraron resultados para "{search}"</p>
          </div>
        ) : (
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(360px,1fr))",gap:24}}>
            {filtered.map((b,i)=><BizCard key={b.id} biz={b} onBiz={onBiz} delay={i*.08} />)}
          </div>
        )}
      </section>

      {/* CATEGORIES GRID */}
      <section id="categories" style={{padding:"40px 64px 120px",maxWidth:1400,margin:"0 auto"}}>
        <div className="divider" style={{marginBottom:80}} />
        <p style={{color:"var(--accent)",fontSize:12,letterSpacing:2,textTransform:"uppercase",marginBottom:16,textAlign:"center"}}>· Para cada tipo de negocio</p>
        <h2 className="serif" style={{fontSize:"clamp(32px,3.5vw,48px)",textAlign:"center",marginBottom:56}}>Una plataforma <em>universal</em></h2>
        <div style={{display:"flex",flexWrap:"wrap",gap:12,justifyContent:"center"}}>
          {[["◈","Barberías"],["◉","Gimnasios"],["◎","Dentistas"],["✦","Spas"],["◈","Tatuadores"],["◉","Coaches"],["◎","Consultorios"],["✦","Estéticas"],["◈","Nutriólogos"],["◉","Fisioterapeutas"]].map(([icon,label])=>(
            <div key={label} className="glass card-lift" style={{padding:"16px 24px",display:"flex",alignItems:"center",gap:10,cursor:"default",borderRadius:100}}>
              <span style={{color:"var(--accent)",fontSize:14}}>{icon}</span>
              <span style={{fontSize:14,fontWeight:500}}>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{borderTop:"1px solid var(--border)",padding:"40px 64px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:16}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <span className="display" style={{fontSize:20,color:"var(--accent)"}}>BOOKFLOW</span>
          <span style={{color:"var(--border)",fontSize:12}}>·</span>
          <span style={{color:"rgba(255,255,255,.25)",fontSize:13}}>La plataforma de reservas premium</span>
        </div>
        <span style={{fontSize:12,color:"rgba(255,255,255,.15)"}}>© 2026 BookFlow</span>
      </footer>
    </div>
  );
}

function BizCard({ biz, onBiz, delay }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div className="card-lift anim-fadeUp" style={{animationDelay:`${delay}s`,borderRadius:20,overflow:"hidden",cursor:"pointer",border:"1px solid var(--border)",background:"var(--surface)"}} onClick={()=>onBiz(biz.slug)} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}>
      <div style={{height:220,overflow:"hidden",position:"relative"}}>
        <img src={biz.heroImg} alt="" style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform .6s var(--ease)",transform:hovered?"scale(1.06)":"scale(1)",filter:"brightness(.6) saturate(.7)"}} />
        <div style={{position:"absolute",inset:0,background:`linear-gradient(to bottom,transparent 40%,rgba(8,8,16,.9))`}} />
        <div style={{position:"absolute",top:16,right:16,background:"rgba(8,8,16,.7)",border:"1px solid rgba(255,255,255,.1)",borderRadius:100,padding:"5px 14px",fontSize:11,fontWeight:600,letterSpacing:.5,color:`rgb(${biz.accentRgb})`}}>{biz.category}</div>
        <div style={{position:"absolute",bottom:20,left:24}}>
          <div className="display" style={{fontSize:38,color:"#fff",lineHeight:.9,marginBottom:4,textShadow:`0 0 20px rgba(${biz.accentRgb},.3)`}}>{biz.name}</div>
        </div>
      </div>
      <div style={{padding:"20px 24px 24px"}}>
        <p style={{fontSize:14,color:"rgba(255,255,255,.45)",marginBottom:18,lineHeight:1.5}}>{biz.tagline}</p>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:16}}>
            <div style={{display:"flex",alignItems:"center",gap:5}}>
              <Ico n="star" s={14} c={`rgb(${biz.accentRgb})`} />
              <span style={{fontSize:13,fontWeight:700}}>4.9</span>
              <span style={{fontSize:12,color:"rgba(255,255,255,.3)"}}>({biz.staff.reduce((a,s)=>a+s.cuts,0).toLocaleString()})</span>
            </div>
            <div style={{fontSize:13,color:"rgba(255,255,255,.3)"}}>Desde ${Math.min(...biz.services.map(s=>s.price))}</div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:6,color:`rgb(${biz.accentRgb})`,fontSize:13,fontWeight:600,transition:"gap .2s",gap:hovered?10:6}}>
            Ver más <Ico n="arrow" s={14} c={`rgb(${biz.accentRgb})`} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   BUSINESS PAGE
═══════════════════════════════════════════════════════════════ */
function BizPage({ biz, onHome, onBook, onAdminHint }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeReview, setActiveReview] = useState(0);
  const galleryRef = useRef(null);

  useEffect(() => {
    const s = () => setScrolled(window.scrollY>60);
    window.addEventListener("scroll",s);
    return () => window.removeEventListener("scroll",s);
  },[]);

  useEffect(() => {
    const t = setInterval(()=>setActiveReview(p=>(p+1)%biz.reviews.length), 4000);
    return () => clearInterval(t);
  },[biz.reviews.length]);

  const scroll = dir => { if(galleryRef.current) galleryRef.current.scrollBy({left:dir*300,behavior:"smooth"}); };

  return (
    <div style={{background:"var(--ink)",minHeight:"100vh",color:"var(--text)"}}>
      {/* NAV */}
      <nav className={`topnav ${scrolled?"scrolled":""}`}>
        <div style={{display:"flex",alignItems:"center",gap:16}}>
          <button onClick={onHome} className="btn btn-ghost btn-sm" style={{padding:"8px 14px",gap:6}}><Ico n="chevL" s={14} />Inicio</button>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:20,color:"var(--accent)"}}>{biz.emoji}</span>
            <span className="display" style={{fontSize:22,color:"#fff"}}>{biz.name}</span>
          </div>
        </div>
        <div style={{display:"flex",gap:12,alignItems:"center"}}>
          <ul className="nav-links hide-sm" style={{marginRight:8}}>
            {["Servicios","Equipo","Galería","Reseñas"].map(x=>(
              <li key={x}><a href={`#${x.toLowerCase()}`}>{x}</a></li>
            ))}
          </ul>
          <button className="btn btn-gold" onClick={onBook}>
            <Ico n="calendar" s={16} c="#04030a" /> Reservar Ahora
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{position:"relative",height:"100vh",display:"flex",alignItems:"center",overflow:"hidden"}}>
        <img src={biz.heroImg} alt="" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",filter:"brightness(.3) saturate(.7)"}} />
        <div style={{position:"absolute",inset:0,background:`linear-gradient(135deg,rgba(8,8,16,.9) 40%,rgba(8,8,16,.4))`}} />
        <div style={{position:"absolute",top:"50%",right:"5%",transform:"translateY(-50%)",width:"35%",height:"50%",borderRadius:28,overflow:"hidden",opacity:.5,filter:"blur(2px)"}} className="hide-sm">
          <img src={biz.gallery[1]||biz.heroImg} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} />
        </div>
        <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 30% 60%,rgba(${biz.accentRgb},.07) 0%,transparent 55%)`}} />

        <div style={{position:"relative",zIndex:2,padding:"0 64px",maxWidth:1200,margin:"0 auto",width:"100%"}}>
          <div className="anim-fadeUp" style={{animationDelay:".1s"}}>
            <div className="hero-eyebrow" style={{marginBottom:20,color:`rgb(${biz.accentRgb})`}}>
              {biz.category}
            </div>
          </div>
          <h1 className="anim-fadeUp" style={{animationDelay:".2s",fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(72px,10vw,130px)",lineHeight:.9,color:"#fff",marginBottom:32,letterSpacing:".02em",whiteSpace:"pre-line"}}>
            {biz.headline}
          </h1>
          <p className="anim-fadeUp" style={{animationDelay:".3s",fontSize:18,color:"rgba(255,255,255,.5)",maxWidth:500,marginBottom:48,lineHeight:1.7}}>{biz.tagline}</p>
          <div className="anim-fadeUp" style={{animationDelay:".4s",display:"flex",gap:16,flexWrap:"wrap",alignItems:"center"}}>
            <button className="btn btn-gold btn-lg" onClick={onBook}>
              <Ico n="calendar" s={18} c="#04030a" /> Reservar Cita
            </button>
            <button className="btn btn-outline btn-lg" onClick={()=>document.getElementById("biz-servicios")?.scrollIntoView({behavior:"smooth"})}>
              Ver Servicios
            </button>
            <div style={{display:"flex",alignItems:"center",gap:4,marginLeft:8}}>
              {[1,2,3,4,5].map(n=><Ico key={n} n="star" s={14} c={`rgb(${biz.accentRgb})`} />)}
              <span style={{fontSize:13,color:"rgba(255,255,255,.4)",marginLeft:8}}>{biz.reviews.length * 84 + 120}+ reseñas</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{position:"absolute",bottom:40,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8,animation:"float 2.5s ease-in-out infinite"}}>
          <div style={{width:1,height:48,background:`linear-gradient(to bottom,rgba(${biz.accentRgb},.6),transparent)`}} />
          <span style={{fontSize:10,letterSpacing:2,color:"rgba(255,255,255,.25)",textTransform:"uppercase"}}>Scroll</span>
        </div>
      </section>

      {/* SERVICES */}
      <section id="biz-servicios" style={{padding:"120px 64px",maxWidth:1400,margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:64,flexWrap:"wrap",gap:24}}>
          <div>
            <p style={{color:"var(--accent)",fontSize:11,letterSpacing:2.5,textTransform:"uppercase",marginBottom:14}}>· Servicios</p>
            <h2 className="serif" style={{fontSize:"clamp(36px,4vw,54px)"}}>Todo lo que<br/><em>ofrecemos</em></h2>
          </div>
          <button className="btn btn-gold" onClick={onBook}><Ico n="calendar" s={16} c="#04030a" /> Agendar Ahora</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:20}}>
          {biz.services.map((svc,i)=>(
            <div key={svc.id} className="glass card-lift anim-fadeUp" style={{animationDelay:`${i*.1}s`,padding:32,cursor:"pointer",position:"relative",overflow:"hidden"}} onClick={onBook}>
              <div style={{position:"absolute",top:-20,right:-20,width:80,height:80,borderRadius:"50%",background:`radial-gradient(circle,rgba(${biz.accentRgb},.12),transparent)`,transition:"all .4s"}} />
              <div style={{fontSize:28,color:"var(--accent)",marginBottom:20,fontFamily:"'Playfair Display',serif"}}>{svc.icon}</div>
              <h3 style={{fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:19,marginBottom:10}}>{svc.name}</h3>
              <p style={{fontSize:14,color:"rgba(255,255,255,.4)",marginBottom:24,lineHeight:1.6}}>{svc.desc}</p>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <span className="display" style={{fontSize:34,color:"var(--accent)"}}>${svc.price}</span>
                <div style={{display:"flex",alignItems:"center",gap:5,color:"rgba(255,255,255,.3)",fontSize:13}}>
                  <Ico n="clock" s={13} c="rgba(255,255,255,.3)" /> {svc.duration} min
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STAFF */}
      <section id="equipo" style={{padding:"40px 0 120px",overflow:"hidden"}}>
        <div style={{padding:"0 64px",maxWidth:1400,margin:"0 auto",marginBottom:56}}>
          <p style={{color:"var(--accent)",fontSize:11,letterSpacing:2.5,textTransform:"uppercase",marginBottom:14}}>· Nuestro Equipo</p>
          <h2 className="serif" style={{fontSize:"clamp(36px,4vw,54px)"}}>Los mejores<br/><em>profesionales</em></h2>
        </div>
        <div style={{display:"flex",gap:24,padding:"0 64px",overflow:"visible"}}>
          {biz.staff.map((s,i)=>(
            <div key={s.id} className="card-lift anim-fadeUp" style={{animationDelay:`${i*.1}s`,flex:"0 0 280px",background:"var(--surface)",border:"1px solid var(--border)",borderRadius:20,padding:32,textAlign:"center"}}>
              <div style={{width:80,height:80,borderRadius:"50%",background:`radial-gradient(circle,rgba(${biz.accentRgb},.15),rgba(${biz.accentRgb},.03))`,border:`2px solid rgba(${biz.accentRgb},.3)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,margin:"0 auto 20px"}}>
                {s.emoji}
              </div>
              <h3 style={{fontWeight:700,fontSize:18,marginBottom:6}}>{s.name}</h3>
              <p style={{fontSize:12,color:"var(--accent)",fontWeight:600,textTransform:"uppercase",letterSpacing:1,marginBottom:20}}>{s.title}</p>
              <div style={{display:"flex",justifyContent:"center",gap:20}}>
                <div style={{textAlign:"center"}}>
                  <div className="display" style={{fontSize:26,color:"var(--accent)"}}>{s.rating}</div>
                  <div style={{fontSize:11,color:"rgba(255,255,255,.3)"}}>Rating</div>
                </div>
                <div style={{width:1,background:"var(--border)"}} />
                <div style={{textAlign:"center"}}>
                  <div className="display" style={{fontSize:26,color:"var(--accent)"}}>{s.cuts.toLocaleString()}</div>
                  <div style={{fontSize:11,color:"rgba(255,255,255,.3)"}}>Sesiones</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY DRAG SLIDER */}
      <section id="galería" style={{padding:"40px 0 120px"}}>
        <div style={{padding:"0 64px",maxWidth:1400,margin:"0 auto",marginBottom:40,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <p style={{color:"var(--accent)",fontSize:11,letterSpacing:2.5,textTransform:"uppercase",marginBottom:14}}>· Galería</p>
            <h2 className="serif" style={{fontSize:"clamp(36px,4vw,54px)"}}>Nuestro <em>trabajo</em></h2>
          </div>
          <div style={{display:"flex",gap:8}}>
            <button className="btn btn-ghost btn-icon" onClick={()=>scroll(-1)}><Ico n="chevL" s={16} /></button>
            <button className="btn btn-ghost btn-icon" onClick={()=>scroll(1)}><Ico n="chevR" s={16} /></button>
          </div>
        </div>
        <div ref={galleryRef} className="gallery-track scroll-hide" style={{padding:"0 64px",gap:16}}>
          {[...biz.gallery,...biz.gallery].map((img,i)=>(
            <div key={i} className="gallery-slide" style={{flex:"0 0 300px"}}>
              <img src={img} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS SLIDER */}
      <section id="reseñas" style={{padding:"60px 64px 140px",maxWidth:1400,margin:"0 auto"}}>
        <div className="divider" style={{marginBottom:80}} />
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"center"}}>
          <div>
            <p style={{color:"var(--accent)",fontSize:11,letterSpacing:2.5,textTransform:"uppercase",marginBottom:14}}>· Testimonios</p>
            <h2 className="serif" style={{fontSize:"clamp(36px,4vw,54px)",marginBottom:48}}>Lo que dicen<br/><em>nuestros clientes</em></h2>
            <div style={{display:"flex",gap:10}}>
              {biz.reviews.map((_,i)=>(
                <button key={i} onClick={()=>setActiveReview(i)} style={{width:i===activeReview?32:10,height:8,borderRadius:4,background:i===activeReview?"var(--accent)":"rgba(255,255,255,.15)",border:"none",cursor:"pointer",transition:"all .35s var(--ease)",padding:0}} />
              ))}
            </div>
          </div>
          <div style={{position:"relative",minHeight:180}}>
            {biz.reviews.map((r,i)=>(
              <div key={i} style={{position:i===0?"relative":"absolute",inset:0,opacity:i===activeReview?1:0,transform:`translateY(${i===activeReview?0:16}px)`,transition:"all .5s var(--ease)",pointerEvents:i===activeReview?"auto":"none"}}>
                <div style={{marginBottom:20,display:"flex",gap:2}}>
                  {[1,2,3,4,5].map(n=><Ico key={n} n="star" s={16} c="var(--accent)" />)}
                </div>
                <blockquote className="serif" style={{fontSize:"clamp(18px,2vw,26px)",fontStyle:"italic",color:"rgba(255,255,255,.85)",lineHeight:1.5,marginBottom:28,letterSpacing:".01em"}}>
                  "{r.text}"
                </blockquote>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <div style={{width:42,height:42,borderRadius:"50%",background:`rgba(${biz.accentRgb},.15)`,border:`1.5px solid rgba(${biz.accentRgb},.3)`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:16,color:"var(--accent)"}}>
                    {r.name[0]}
                  </div>
                  <div>
                    <div style={{fontWeight:600,fontSize:15}}>{r.name}</div>
                    <div style={{fontSize:12,color:"var(--accent)"}}>Cliente verificado ✦</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div style={{position:"relative",overflow:"hidden",margin:"0 64px 100px",borderRadius:28}}>
        <img src={biz.heroImg} alt="" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",filter:"brightness(.2) saturate(.5)"}} />
        <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at center,rgba(${biz.accentRgb},.15),transparent 60%)`}} />
        <div style={{position:"relative",zIndex:2,padding:"80px 64px",textAlign:"center"}}>
          <h2 className="display" style={{fontSize:"clamp(52px,7vw,96px)",color:"#fff",marginBottom:24,letterSpacing:".02em"}}>RESERVA TU CITA HOY</h2>
          <p style={{fontSize:18,color:"rgba(255,255,255,.5)",marginBottom:40}}>Disponibilidad en tiempo real · Sin registro necesario</p>
          <button className="btn btn-gold btn-lg" onClick={onBook} style={{fontSize:17,padding:"18px 52px"}}>
            <Ico n="calendar" s={18} c="#04030a" /> Reservar Ahora — Es Gratis
          </button>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{borderTop:"1px solid var(--border)",padding:"32px 64px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <span style={{color:"var(--accent)",fontSize:18}}>{biz.emoji}</span>
          <span className="display" style={{fontSize:20}}>{biz.fullName}</span>
        </div>
        <div style={{display:"flex",gap:24,alignItems:"center"}}>
          <span style={{color:"rgba(255,255,255,.15)",fontSize:12}}>Powered by BookFlow</span>
          <button onClick={onAdminHint} style={{background:"none",border:"none",cursor:"pointer",color:"rgba(255,255,255,.07)",fontSize:11}}>·</button>
        </div>
      </footer>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   BOOKING MODAL — 4 STEPS
═══════════════════════════════════════════════════════════════ */
function BookingModal({ biz, onClose, onConfirm, businesses }) {
  const [step, setStep] = useState(1);
  const [sel, setSel] = useState({ service:null, staff:null, date:null, time:null, name:"", phone:"", email:"", note:"" });
  const [done, setDone] = useState(false);
  const [calY, setCalY] = useState(new Date().getFullYear());
  const [calM, setCalM] = useState(new Date().getMonth());

  const dkey = ds => { const d=new Date(ds+"T12:00:00"); return DKEYS[d.getDay()]; };
  const slots = sel.date ? (biz.schedule[dkey(sel.date)]||[]) : [];
  const taken = biz.bookings.filter(b=>b.date===sel.date&&b.staff===sel.staff?.name&&b.status!=="cancelled").map(b=>b.time);

  const confirm = () => {
    onConfirm({ client:sel.name, service:sel.service.name, staff:sel.staff.name, date:sel.date, time:sel.time, phone:sel.phone });
    setDone(true);
  };

  const canGo = [!!sel.service, !!sel.staff, !!(sel.date&&sel.time), !!(sel.name&&sel.phone)];
  const STEPS = ["Servicio","Profesional","Fecha & Hora","Confirmar"];

  if(done) return (
    <div className="overlay">
      <div className="modal" style={{textAlign:"center",maxWidth:480}}>
        <div style={{fontSize:72,marginBottom:8,animation:"float 2s ease-in-out infinite"}}>🎉</div>
        <h2 className="serif" style={{fontSize:32,marginBottom:12}}>¡Cita Confirmada!</h2>
        <p style={{color:"rgba(255,255,255,.45)",marginBottom:36,lineHeight:1.7}}>Tu reserva ha sido recibida.<br/>Te contactaremos para confirmar.</p>
        <div className="glass" style={{padding:24,marginBottom:32,textAlign:"left"}}>
          {[["Servicio",sel.service?.name],["Profesional",sel.staff?.name],["Fecha",fmtDate(sel.date)],["Hora",sel.time],["Total",`$${sel.service?.price} MXN`]].map(([k,v])=>(
            <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid var(--border)",fontSize:15}}>
              <span style={{color:"rgba(255,255,255,.4)"}}>{k}</span>
              <span style={{fontWeight:600,color:k==="Total"?"var(--accent)":"inherit"}}>{v}</span>
            </div>
          ))}
        </div>
        <button className="btn btn-gold" style={{width:"100%",justifyContent:"center"}} onClick={onClose}>
          <Ico n="check" s={16} c="#04030a" /> Perfecto, ¡Gracias!
        </button>
      </div>
    </div>
  );

  return (
    <div className="overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal" style={{maxWidth:620}}>
        <button className="modal-x" onClick={onClose}>✕</button>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:32}}>
          <span style={{fontSize:22,color:"var(--accent)"}}>{biz.emoji}</span>
          <div>
            <div className="display" style={{fontSize:22}}>{biz.fullName}</div>
            <div style={{fontSize:12,color:"rgba(255,255,255,.3)"}}>Sistema de Reservas</div>
          </div>
        </div>

        {/* STEPS */}
        <div className="steps">
          {STEPS.map((s,i)=>(
            <div key={s} style={{display:"flex",alignItems:"center",flex:i<STEPS.length-1?1:"none"}}>
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                <div className={`step-dot ${i+1<step?"done":i+1===step?"active":"future"}`}>
                  {i+1<step ? <Ico n="check" s={12} c="#04030a" /> : i+1}
                </div>
                <span className={`step-lbl ${i+1===step?"active":""}`}>{s}</span>
              </div>
              {i<STEPS.length-1 && <div className={`step-line ${i+1<step?"done":""}`} style={{margin:"0 6px",marginBottom:20}} />}
            </div>
          ))}
        </div>

        {/* STEP 1 */}
        {step===1 && (
          <div className="anim-fadeUp">
            <h3 style={{fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:18,marginBottom:20}}>Elige un servicio</h3>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {biz.services.map(svc=>(
                <div key={svc.id} onClick={()=>setSel(s=>({...s,service:svc}))} style={{padding:"18px 22px",borderRadius:12,border:`1.5px solid ${sel.service?.id===svc.id?"var(--accent)":"rgba(255,255,255,.07)"}`,background:sel.service?.id===svc.id?`rgba(${biz.accentRgb},.06)`:"rgba(255,255,255,.02)",cursor:"pointer",transition:"all .25s",display:"flex",alignItems:"center",gap:16}}>
                  <span style={{fontSize:24,color:"var(--accent)"}}>{svc.icon}</span>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:16,marginBottom:3}}>{svc.name}</div>
                    <div style={{fontSize:13,color:"rgba(255,255,255,.35)"}}>{svc.desc} · {svc.duration} min</div>
                  </div>
                  <div>
                    <div className="display" style={{fontSize:26,color:"var(--accent)"}}>${svc.price}</div>
                  </div>
                  {sel.service?.id===svc.id && <div style={{width:22,height:22,borderRadius:"50%",background:"var(--accent)",display:"flex",alignItems:"center",justifyContent:"center"}}><Ico n="check" s={12} c="#04030a" /></div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step===2 && (
          <div className="anim-fadeUp">
            <h3 style={{fontWeight:700,fontSize:18,marginBottom:20}}>Elige tu profesional</h3>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:14}}>
              {biz.staff.map(s=>(
                <div key={s.id} onClick={()=>setSel(x=>({...x,staff:s}))} style={{padding:"24px 16px",borderRadius:14,border:`1.5px solid ${sel.staff?.id===s.id?"var(--accent)":"rgba(255,255,255,.07)"}`,background:sel.staff?.id===s.id?`rgba(${biz.accentRgb},.06)`:"rgba(255,255,255,.02)",cursor:"pointer",transition:"all .25s",textAlign:"center"}}>
                  <div style={{width:56,height:56,borderRadius:"50%",background:`rgba(${biz.accentRgb},.1)`,border:`1.5px solid rgba(${biz.accentRgb},.3)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,margin:"0 auto 14px"}}>{s.emoji}</div>
                  <div style={{fontWeight:700,fontSize:15,marginBottom:3}}>{s.name}</div>
                  <div style={{fontSize:11,color:"var(--accent)",fontWeight:600,textTransform:"uppercase",letterSpacing:.8,marginBottom:12}}>{s.title}</div>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:4}}>
                    <Ico n="star" s={12} c="var(--accent)" />
                    <span style={{fontSize:13,fontWeight:700}}>{s.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3 — CALENDAR */}
        {step===3 && (
          <div className="anim-fadeUp">
            <h3 style={{fontWeight:700,fontSize:18,marginBottom:24}}>Elige fecha y hora</h3>
            <div className="glass" style={{padding:20,marginBottom:20}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
                <button onClick={()=>{if(calM===0){setCalM(11);setCalY(y=>y-1)}else setCalM(m=>m-1)}} className="btn btn-ghost btn-icon" style={{width:32,height:32}}><Ico n="chevL" s={14} /></button>
                <span style={{fontWeight:700,fontSize:15}}>{MONTHS[calM]} {calY}</span>
                <button onClick={()=>{if(calM===11){setCalM(0);setCalY(y=>y+1)}else setCalM(m=>m+1)}} className="btn btn-ghost btn-icon" style={{width:32,height:32}}><Ico n="chevR" s={14} /></button>
              </div>
              <div className="cal-grid" style={{marginBottom:6}}>
                {DLABELS.map(d=><div key={d} className="cal-hdr">{d}</div>)}
              </div>
              <div className="cal-grid">
                {Array(new Date(calY,calM,1).getDay()).fill(null).map((_,i)=><div key={`e${i}`} className="cal-day empty"/>)}
                {Array(new Date(calY,calM+1,0).getDate()).fill(null).map((_,i)=>{
                  const d=i+1, ds=dateStr(calY,calM,d);
                  const dk=DKEYS[new Date(calY,calM,d).getDay()];
                  const has=(biz.schedule[dk]||[]).length>0;
                  const past=ds<today, isTod=ds===today, isSel=ds===sel.date;
                  return (
                    <div key={d} className={`cal-day ${past?"past":has?"avail":""} ${isTod&&!past?"today":""} ${isSel?"sel":""}`}
                      onClick={()=>!past&&has&&setSel(s=>({...s,date:ds,time:null}))}>{d}</div>
                  );
                })}
              </div>
            </div>
            {sel.date && (
              <div>
                <p style={{fontSize:12,color:"rgba(255,255,255,.35)",marginBottom:12}}>Horarios disponibles — {fmtDate(sel.date)}</p>
                <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:8}}>
                  {slots.map(t=>(
                    <div key={t} className={`slot ${taken.includes(t)?"taken":""} ${sel.time===t?"sel":""}`} onClick={()=>!taken.includes(t)&&setSel(s=>({...s,time:t}))}>{t}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 4 */}
        {step===4 && (
          <div className="anim-fadeUp">
            <h3 style={{fontWeight:700,fontSize:18,marginBottom:20}}>Confirma tu cita</h3>
            <div className="glass" style={{padding:20,marginBottom:24,borderRadius:14}}>
              <p style={{fontSize:11,letterSpacing:1.5,color:"rgba(255,255,255,.3)",textTransform:"uppercase",marginBottom:14}}>Resumen</p>
              {[["Servicio",sel.service?.name],["Profesional",sel.staff?.name],["Fecha",fmtDate(sel.date)],["Hora",sel.time],["Total",`$${sel.service?.price} MXN`]].map(([k,v])=>(
                <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:"1px solid rgba(255,255,255,.04)",fontSize:14}}>
                  <span style={{color:"rgba(255,255,255,.4)"}}>{k}</span>
                  <span style={{fontWeight:600,color:k==="Total"?"var(--accent)":undefined}}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
              <div>
                <span className="inp-label">Nombre *</span>
                <input className="inp" placeholder="Tu nombre completo" value={sel.name} onChange={e=>setSel(s=>({...s,name:e.target.value}))} />
              </div>
              <div>
                <span className="inp-label">Teléfono *</span>
                <input className="inp" placeholder="55 1234 5678" value={sel.phone} onChange={e=>setSel(s=>({...s,phone:e.target.value}))} />
              </div>
            </div>
            <div style={{marginBottom:14}}>
              <span className="inp-label">Email</span>
              <input className="inp" placeholder="tu@email.com" value={sel.email} onChange={e=>setSel(s=>({...s,email:e.target.value}))} />
            </div>
            <div>
              <span className="inp-label">Notas adicionales</span>
              <textarea className="inp" rows={2} placeholder="Solicitudes especiales..." value={sel.note} onChange={e=>setSel(s=>({...s,note:e.target.value}))} style={{resize:"none"}} />
            </div>
          </div>
        )}

        {/* NAVIGATION */}
        <div style={{display:"flex",justifyContent:"space-between",marginTop:28,gap:12}}>
          {step>1 ? <button className="btn btn-ghost" onClick={()=>setStep(s=>s-1)}><Ico n="chevL" s={14}/>Anterior</button> : <div/>}
          {step<4 ? (
            <button className="btn btn-gold" disabled={!canGo[step-1]} onClick={()=>setStep(s=>s+1)} style={{opacity:canGo[step-1]?1:.4,cursor:canGo[step-1]?"pointer":"not-allowed"}}>
              Siguiente <Ico n="chevR" s={14} c="#04030a"/>
            </button>
          ) : (
            <button className="btn btn-gold" disabled={!canGo[3]} onClick={confirm} style={{opacity:canGo[3]?1:.4,cursor:canGo[3]?"pointer":"not-allowed"}}>
              <Ico n="check" s={14} c="#04030a"/> Confirmar Cita
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ADMIN GATE — Hidden Login Page
═══════════════════════════════════════════════════════════════ */
function AdminGate({ onLogin, onHome, isSuperAdmin, bizSlug, businesses }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);
  const biz = bizSlug ? businesses?.find(b=>b.slug===bizSlug) : null;

  const submit = async () => {
    if(!email||!pass){setErr("Ingresa tus credenciales");return;}
    setLoading(true); setErr("");
    await new Promise(r=>setTimeout(r,900));
    const ok = onLogin(email,pass);
    if(!ok) setErr("Credenciales incorrectas. Acceso denegado.");
    setLoading(false);
  };

  return (
    <div style={{minHeight:"100vh",background:"var(--ink)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden"}}>
      {/* BG */}
      <div style={{position:"absolute",inset:0}}>
        {biz && <img src={biz.heroImg} alt="" style={{width:"100%",height:"100%",objectFit:"cover",filter:"brightness(.08) saturate(.3)"}} />}
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 40%,rgba(212,175,55,.06),transparent 60%)"}} />
      </div>

      {/* Animated grid */}
      <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(255,255,255,.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.02) 1px,transparent 1px)",backgroundSize:"60px 60px"}} />

      <button onClick={onHome} className="btn btn-ghost btn-sm" style={{position:"absolute",top:32,left:32}}>
        <Ico n="chevL" s={14}/>Inicio
      </button>

      {/* Panel */}
      <div className="anim-scale" style={{position:"relative",zIndex:5,width:"100%",maxWidth:440,padding:"0 24px"}}>
        <div style={{background:"rgba(10,10,20,.95)",border:"1px solid rgba(255,255,255,.08)",borderRadius:24,padding:"48px 44px",boxShadow:"0 48px 80px rgba(0,0,0,.6)"}}>
          {/* Logo/Icon */}
          <div style={{textAlign:"center",marginBottom:40}}>
            <div style={{width:64,height:64,borderRadius:18,background:"linear-gradient(135deg,rgba(212,175,55,.15),rgba(212,175,55,.06))",border:"1px solid rgba(212,175,55,.25)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}>
              {isSuperAdmin ? <Ico n="crown" s={28} c="var(--accent)" /> : <Ico n="lock" s={26} c="var(--accent)" />}
            </div>
            <h1 className="display" style={{fontSize:32,marginBottom:8}}>{isSuperAdmin?"SUPER ADMIN":"ADMIN PANEL"}</h1>
            {biz && <p style={{fontSize:13,color:"rgba(255,255,255,.35)"}}>{biz.fullName}</p>}
            {!biz && <p style={{fontSize:13,color:"rgba(255,255,255,.35)"}}>Acceso restringido</p>}
          </div>

          {/* URL indicator */}
          <div className="url-bar" style={{margin:"0 auto 28px",display:"flex",justifyContent:"center"}}>
            <Ico n="lock" s={11} c="rgba(255,255,255,.25)" />
            <span>bookflow.app/</span>
            {biz ? <><span style={{color:"rgba(255,255,255,.4)"}}>{biz.slug}/</span><span>admin</span></> : <span>admin</span>}
          </div>

          <div style={{display:"flex",flexDirection:"column",gap:16,marginBottom:24}}>
            <div>
              <span className="inp-label">Email</span>
              <input className="inp" type="email" placeholder="tu@email.com" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()} onFocus={()=>setFocused("email")} onBlur={()=>setFocused(null)} style={{borderColor:focused==="email"?"var(--accent)":undefined}} />
            </div>
            <div>
              <span className="inp-label">Contraseña</span>
              <div style={{position:"relative"}}>
                <input className="inp" type={show?"text":"password"} placeholder="••••••••" value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()} onFocus={()=>setFocused("pass")} onBlur={()=>setFocused(null)} style={{paddingRight:44,borderColor:focused==="pass"?"var(--accent)":undefined}} />
                <button onClick={()=>setShow(!show)} style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"rgba(255,255,255,.3)",display:"flex",padding:4}}>
                  <Ico n={show?"eyeoff":"eye"} s={16} />
                </button>
              </div>
            </div>
          </div>

          {err && (
            <div className="anim-slideRight" style={{background:"rgba(239,68,68,.08)",border:"1px solid rgba(239,68,68,.2)",borderRadius:8,padding:"11px 16px",fontSize:13,color:"#ef4444",marginBottom:16,display:"flex",alignItems:"center",gap:8}}>
              <Ico n="x" s={14} c="#ef4444" /> {err}
            </div>
          )}

          <button className="btn btn-gold" style={{width:"100%",justifyContent:"center",height:48,fontSize:15}} onClick={submit} disabled={loading}>
            {loading ? <span style={{animation:"rotate 1s linear infinite",display:"inline-block",fontSize:18}}>⟳</span> : <Ico n="arrow" s={16} c="#04030a" />}
            {loading ? "Verificando..." : "Iniciar Sesión"}
          </button>

          <p style={{textAlign:"center",marginTop:20,fontSize:12,color:"rgba(255,255,255,.15)"}}>Sistema protegido · Acceso autorizado únicamente</p>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   BIZ ADMIN PANEL
═══════════════════════════════════════════════════════════════ */
function BizAdmin({ biz, onHome, onUpdate }) {
  const [sec, setSec] = useState("dash");
  const [svcModal, setSvcModal] = useState(null);

  const stats = {
    total: biz.bookings.length,
    confirmed: biz.bookings.filter(b=>b.status==="confirmed").length,
    pending: biz.bookings.filter(b=>b.status==="pending").length,
    revenue: biz.bookings.filter(b=>b.status==="confirmed").reduce((a,bk)=>{
      const s=biz.services.find(x=>x.name===bk.service); return a+(s?.price||0);
    },0),
  };

  const updBooking = (id, upd) => onUpdate(biz.id, {bookings:biz.bookings.map(b=>b.id===id?{...b,...upd}:b)});

  const NAV = [
    {k:"dash",label:"Dashboard",icon:"sparkle"},
    {k:"bookings",label:"Reservas",icon:"calendar"},
    {k:"services",label:"Servicios",icon:"settings"},
    {k:"gallery",label:"Galería",icon:"img"},
    {k:"schedule",label:"Horarios",icon:"clock"},
  ];

  return (
    <div style={{display:"flex",minHeight:"100vh",background:"var(--ink)"}}>
      <aside className="sidebar">
        <div style={{padding:"12px 12px 28px"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,padding:"12px",borderRadius:12,background:"rgba(255,255,255,.03)",border:"1px solid var(--border)"}}>
            <span style={{fontSize:26,color:"var(--accent)"}}>{biz.emoji}</span>
            <div>
              <div className="display" style={{fontSize:17,color:"#fff"}}>{biz.name}</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,.3)"}}>Admin Panel</div>
            </div>
          </div>
        </div>
        <div className="s-section">Principal</div>
        {NAV.map(n=>(
          <button key={n.k} className={`s-item ${sec===n.k?"active":""}`} onClick={()=>setSec(n.k)}>
            <Ico n={n.icon} s={15} c={sec===n.k?"var(--accent)":"rgba(255,255,255,.4)"} /> {n.label}
          </button>
        ))}
        <div style={{flex:1}} />
        <div className="s-section" style={{borderTop:"1px solid var(--border)",paddingTop:20}}>Sesión</div>
        <button className="s-item" onClick={onHome} style={{color:"rgba(239,68,68,.7)"}}>
          <Ico n="logout" s={15} c="rgba(239,68,68,.7)" /> Cerrar Sesión
        </button>
      </aside>

      <main style={{flex:1,padding:"48px",overflowY:"auto",maxWidth:"calc(100vw - 256px)"}}>
        {sec==="dash" && (
          <div className="anim-fadeIn">
            <div style={{marginBottom:40}}>
              <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:40,marginBottom:6}}>Dashboard</h1>
              <p style={{color:"rgba(255,255,255,.35)"}}>Resumen de {biz.fullName}</p>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:18,marginBottom:44}}>
              {[
                {label:"Reservas Totales",val:stats.total,color:`rgb(${biz.accentRgb})`,icon:"📊"},
                {label:"Confirmadas",val:stats.confirmed,color:"#4ade80",icon:"✅"},
                {label:"Pendientes",val:stats.pending,color:"#fbbf24",icon:"⏳"},
                {label:"Ingresos",val:`$${stats.revenue.toLocaleString()}`,color:`rgb(${biz.accentRgb})`,icon:"💰"},
              ].map(s=>(
                <div key={s.label} className="stat-orb card-lift" style={{"--accent-rgb":biz.accentRgb}}>
                  <div style={{fontSize:30,position:"relative"}}>{s.icon}</div>
                  <div className="display" style={{fontSize:34,color:s.color,position:"relative",animation:`countUp .5s ease`}}>{s.val}</div>
                  <div style={{fontSize:12,color:"rgba(255,255,255,.35)",position:"relative",textAlign:"center"}}>{s.label}</div>
                </div>
              ))}
            </div>
            <h2 style={{fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:20,marginBottom:20}}>Reservas Recientes</h2>
            <BookTable bookings={biz.bookings.slice(0,6)} onUpd={updBooking} accentRgb={biz.accentRgb} />
          </div>
        )}

        {sec==="bookings" && (
          <div className="anim-fadeIn">
            <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:40,marginBottom:6}}>Reservas</h1>
            <p style={{color:"rgba(255,255,255,.35)",marginBottom:36}}>Gestiona todas las reservas</p>
            <BookTable bookings={biz.bookings} onUpd={updBooking} accentRgb={biz.accentRgb} />
          </div>
        )}

        {sec==="services" && (
          <div className="anim-fadeIn">
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:36}}>
              <div>
                <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:40,marginBottom:6}}>Servicios</h1>
                <p style={{color:"rgba(255,255,255,.35)"}}>Precios y descripiones</p>
              </div>
              <button className="btn btn-gold btn-sm" onClick={()=>setSvcModal({})}>
                <Ico n="plus" s={14} c="#04030a"/> Nuevo Servicio
              </button>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {biz.services.map(svc=>(
                <div key={svc.id} className="glass card-lift" style={{padding:"20px 24px",display:"flex",alignItems:"center",gap:16}}>
                  <span style={{fontSize:28,color:"var(--accent)"}}>{svc.icon}</span>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:16}}>{svc.name}</div>
                    <div style={{fontSize:13,color:"rgba(255,255,255,.35)"}}>{svc.desc} · {svc.duration} min</div>
                  </div>
                  <div className="display" style={{fontSize:28,color:"var(--accent)"}}>${svc.price}</div>
                  <button className="btn btn-ghost btn-sm" onClick={()=>setSvcModal(svc)}><Ico n="edit" s={14}/> Editar</button>
                  <button className="btn btn-danger btn-sm" onClick={()=>onUpdate(biz.id,{services:biz.services.filter(s=>s.id!==svc.id)})}><Ico n="trash" s={14} c="#ef4444"/></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {sec==="gallery" && (
          <div className="anim-fadeIn">
            <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:40,marginBottom:6}}>Galería</h1>
            <p style={{color:"rgba(255,255,255,.35)",marginBottom:36}}>Fotos de tus trabajos</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:16}}>
              {biz.gallery.map((img,i)=>(
                <div key={i} style={{position:"relative",borderRadius:14,overflow:"hidden",aspectRatio:"1"}}>
                  <img src={img} alt="" style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform .4s"}} onMouseEnter={e=>e.target.style.transform="scale(1.05)"} onMouseLeave={e=>e.target.style.transform="scale(1)"} />
                  <button onClick={()=>onUpdate(biz.id,{gallery:biz.gallery.filter((_,idx)=>idx!==i)})} style={{position:"absolute",top:8,right:8,background:"rgba(239,68,68,.85)",border:"none",cursor:"pointer",width:30,height:30,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff"}}><Ico n="x" s={13} c="#fff"/></button>
                </div>
              ))}
              <div className="glass" style={{aspectRatio:"1",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,cursor:"pointer",borderRadius:14,borderStyle:"dashed"}} onClick={()=>{const u=prompt("URL de la imagen:");if(u)onUpdate(biz.id,{gallery:[...biz.gallery,u]})}}>
                <Ico n="plus" s={24} c="rgba(255,255,255,.2)" />
                <span style={{fontSize:12,color:"rgba(255,255,255,.25)"}}>Agregar foto</span>
              </div>
            </div>
          </div>
        )}

        {sec==="schedule" && (
          <div className="anim-fadeIn">
            <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:40,marginBottom:6}}>Horarios</h1>
            <p style={{color:"rgba(255,255,255,.35)",marginBottom:36}}>Disponibilidad por día</p>
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              {DKEYS.map((dk,i)=>{
                const labels=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
                const slots=biz.schedule[dk]||[];
                return (
                  <div key={dk} className="glass" style={{padding:"20px 24px"}}>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:slots.length?14:0}}>
                      <div style={{fontWeight:700,fontSize:16}}>{labels[i]}</div>
                      <div style={{display:"flex",gap:8,alignItems:"center"}}>
                        <span style={{fontSize:12,color:slots.length?"#4ade80":"rgba(255,255,255,.25)"}}>{slots.length?`${slots.length} horarios`:"Cerrado"}</span>
                        <button className="btn btn-ghost btn-sm" onClick={()=>{const t=prompt(`Horario (HH:MM):`);if(t&&/^\d{2}:\d{2}$/.test(t)){const ns={...biz.schedule,[dk]:[...slots,t].sort()};onUpdate(biz.id,{schedule:ns})}}}>+ Add</button>
                      </div>
                    </div>
                    {slots.length>0 && (
                      <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                        {slots.map(sl=>(
                          <div key={sl} style={{display:"flex",alignItems:"center",gap:5,background:"rgba(255,255,255,.05)",border:"1px solid var(--border)",padding:"5px 12px",borderRadius:6,fontSize:13}}>
                            {sl}
                            <button onClick={()=>{const ns={...biz.schedule,[dk]:slots.filter(s=>s!==sl)};onUpdate(biz.id,{schedule:ns})}} style={{background:"none",border:"none",cursor:"pointer",color:"rgba(239,68,68,.6)",display:"flex",padding:0}}><Ico n="x" s={11} c="rgba(239,68,68,.6)"/></button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {svcModal!==null && (
        <SvcModal svc={svcModal} onClose={()=>setSvcModal(null)} onSave={s=>{
          if(s.id) onUpdate(biz.id,{services:biz.services.map(x=>x.id===s.id?s:x)});
          else onUpdate(biz.id,{services:[...biz.services,{...s,id:`sv${Date.now()}`}]});
          setSvcModal(null);
        }} />
      )}
    </div>
  );
}

function BookTable({ bookings, onUpd, accentRgb }) {
  if(!bookings.length) return (
    <div style={{textAlign:"center",padding:"60px 0",color:"rgba(255,255,255,.2)"}}>
      <div style={{fontSize:40,marginBottom:12}}>◎</div>
      <p className="serif" style={{fontSize:20,fontStyle:"italic"}}>Sin reservas aún</p>
    </div>
  );
  return (
    <div style={{overflowX:"auto",borderRadius:16,border:"1px solid var(--border)"}}>
      <table className="data-table" style={{minWidth:700}}>
        <thead><tr>{["Cliente","Servicio","Profesional","Fecha","Hora","Estado","Acciones"].map(h=><th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {bookings.map(b=>(
            <tr key={b.id}>
              <td><div style={{fontWeight:600}}>{b.client}</div><div style={{fontSize:12,color:"rgba(255,255,255,.3)"}}>{b.phone}</div></td>
              <td style={{fontSize:14}}>{b.service}</td>
              <td style={{fontSize:14,color:"rgba(255,255,255,.5)"}}>{b.staff}</td>
              <td style={{fontSize:14}}>{fmtDate(b.date)}</td>
              <td style={{fontWeight:700,fontSize:14,color:`rgb(${accentRgb})`}}>{b.time}</td>
              <td><span className={`badge badge-${b.status}`}>{b.status==="confirmed"?"✓ Confirmada":b.status==="pending"?"⏳ Pendiente":"✕ Cancelada"}</span></td>
              <td>
                <div style={{display:"flex",gap:6}}>
                  {b.status==="pending"&&<button className="btn btn-success btn-sm" onClick={()=>onUpd(b.id,{status:"confirmed"})}>✓ Aceptar</button>}
                  {b.status!=="cancelled"&&<button className="btn btn-danger btn-sm" onClick={()=>onUpd(b.id,{status:"cancelled"})}>✕</button>}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SvcModal({ svc, onClose, onSave }) {
  const [f, setF] = useState({name:"",price:"",duration:30,desc:"",icon:"✦",...svc});
  return (
    <div className="overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal" style={{maxWidth:480}}>
        <button className="modal-x" onClick={onClose}>✕</button>
        <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,marginBottom:28}}>{svc?.id?"EDITAR SERVICIO":"NUEVO SERVICIO"}</h2>
        <div style={{display:"grid",gridTemplateColumns:"64px 1fr",gap:14,marginBottom:14}}>
          <div><span className="inp-label">Icono</span><input className="inp" value={f.icon} onChange={e=>setF(x=>({...x,icon:e.target.value}))} style={{fontSize:22,textAlign:"center",padding:"10px 8px"}} /></div>
          <div><span className="inp-label">Nombre *</span><input className="inp" value={f.name} onChange={e=>setF(x=>({...x,name:e.target.value}))} placeholder="Ej: Corte Premium" /></div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
          <div><span className="inp-label">Precio $</span><input className="inp" type="number" value={f.price} onChange={e=>setF(x=>({...x,price:Number(e.target.value)}))} /></div>
          <div><span className="inp-label">Duración (min)</span><input className="inp" type="number" value={f.duration} onChange={e=>setF(x=>({...x,duration:Number(e.target.value)}))} /></div>
        </div>
        <div style={{marginBottom:24}}><span className="inp-label">Descripción</span><textarea className="inp" rows={2} value={f.desc} onChange={e=>setF(x=>({...x,desc:e.target.value}))} style={{resize:"none"}} /></div>
        <div style={{display:"flex",gap:10}}>
          <button className="btn btn-ghost" style={{flex:1,justifyContent:"center"}} onClick={onClose}>Cancelar</button>
          <button className="btn btn-gold" style={{flex:2,justifyContent:"center"}} onClick={()=>f.name&&f.price&&onSave(f)}>
            <Ico n="check" s={15} c="#04030a"/> Guardar
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SUPER ADMIN
═══════════════════════════════════════════════════════════════ */
function SuperAdmin({ businesses, onHome, onUpdate, onAdd, onViewBiz }) {
  const [sec, setSec] = useState("overview");
  const [selBiz, setSelBiz] = useState(null);
  const [addModal, setAddModal] = useState(false);

  const totals = {
    active: businesses.filter(b=>b.active).length,
    bookings: businesses.reduce((a,b)=>a+b.bookings.length,0),
    revenue: businesses.reduce((a,b)=>a+b.bookings.filter(bk=>bk.status==="confirmed").reduce((s,bk)=>{
      const sv=b.services.find(x=>x.name===bk.service); return s+(sv?.price||0);
    },0),0),
  };

  const NAV = [
    {k:"overview",label:"Overview",icon:"sparkle"},
    {k:"businesses",label:"Negocios",icon:"building"},
    {k:"customize",label:"Personalizar",icon:"palette"},
    {k:"analytics",label:"Analytics",icon:"star"},
  ];

  return (
    <div style={{display:"flex",minHeight:"100vh",background:"var(--ink)"}}>
      <aside className="sidebar">
        <div style={{padding:"12px 12px 28px"}}>
          <div style={{borderRadius:14,overflow:"hidden",background:"linear-gradient(135deg,rgba(212,175,55,.1),rgba(212,175,55,.04))",border:"1px solid rgba(212,175,55,.2)",padding:"16px 14px"}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
              <Ico n="crown" s={18} c="var(--accent)" />
              <span className="display" style={{fontSize:18,color:"var(--accent)"}}>SUPER ADMIN</span>
            </div>
            <div style={{fontSize:11,color:"rgba(255,255,255,.3)",wordBreak:"break-all"}}>Ian.nunez206@gmail.com</div>
          </div>
        </div>
        <div className="s-section">Control Panel</div>
        {NAV.map(n=>(
          <button key={n.k} className={`s-item ${sec===n.k?"active":""}`} onClick={()=>setSec(n.k)}>
            <Ico n={n.icon} s={15} c={sec===n.k?"var(--accent)":"rgba(255,255,255,.4)"} /> {n.label}
          </button>
        ))}
        <div style={{flex:1}} />
        <div className="s-section" style={{borderTop:"1px solid var(--border)",paddingTop:20}}>Sesión</div>
        <button className="s-item" onClick={onHome} style={{color:"rgba(239,68,68,.7)"}}>
          <Ico n="logout" s={15} c="rgba(239,68,68,.7)" /> Salir
        </button>
      </aside>

      <main style={{flex:1,padding:"48px",overflowY:"auto"}}>
        {sec==="overview" && (
          <div className="anim-fadeIn">
            <div style={{marginBottom:44}}>
              <p style={{color:"var(--accent)",fontSize:11,letterSpacing:2.5,textTransform:"uppercase",marginBottom:10}}>· Bienvenido</p>
              <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:52,marginBottom:6}}>
                HOLA, <span style={{color:"var(--accent)"}}>IAN 👑</span>
              </h1>
              <p style={{color:"rgba(255,255,255,.35)",fontSize:16}}>Control absoluto sobre toda la plataforma BookFlow</p>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:18,marginBottom:48}}>
              {[
                {label:"Negocios Activos",val:totals.active,icon:"🏪",color:"var(--accent)"},
                {label:"Total Reservas",val:totals.bookings,icon:"📅",color:"#60a5fa"},
                {label:"Ingresos Totales",val:`$${totals.revenue.toLocaleString()}`,icon:"💰",color:"#4ade80"},
                {label:"En Plataforma",val:businesses.length,icon:"⚡",color:"var(--accent)"},
              ].map(s=>(
                <div key={s.label} className="stat-orb card-lift">
                  <div style={{fontSize:32}}>{s.icon}</div>
                  <div className="display" style={{fontSize:36,color:s.color}}>{s.val}</div>
                  <div style={{fontSize:12,color:"rgba(255,255,255,.3)",textAlign:"center"}}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24}}>
              <h2 style={{fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:22}}>Todos los Negocios</h2>
              <button className="btn btn-gold btn-sm" onClick={()=>setAddModal(true)}><Ico n="plus" s={14} c="#04030a"/> Nuevo</button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:18}}>
              {businesses.map((b,i)=><SuperBizTile key={b.id} biz={b} onToggle={()=>onUpdate(b.id,{active:!b.active})} onCustomize={()=>{setSelBiz(b);setSec("customize")}} onView={()=>onViewBiz(b.slug)} delay={i*.06} />)}
            </div>
          </div>
        )}

        {sec==="businesses" && (
          <div className="anim-fadeIn">
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:36}}>
              <div>
                <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:40,marginBottom:6}}>NEGOCIOS</h1>
                <p style={{color:"rgba(255,255,255,.35)"}}>Gestión completa de todos los negocios</p>
              </div>
              <button className="btn btn-gold" onClick={()=>setAddModal(true)}><Ico n="plus" s={16} c="#04030a"/> Crear Negocio</button>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              {businesses.map(b=>(
                <div key={b.id} className="glass card-lift" style={{padding:"22px 28px",display:"flex",alignItems:"center",gap:20}}>
                  <div style={{width:52,height:52,borderRadius:14,background:`rgba(${b.accentRgb},.1)`,border:`1px solid rgba(${b.accentRgb},.25)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,color:`rgb(${b.accentRgb})`,flexShrink:0}}>{b.emoji}</div>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:4}}>
                      <span className="display" style={{fontSize:22}}>{b.fullName}</span>
                      <span style={{fontSize:10,background:b.active?"rgba(74,222,128,.1)":"rgba(239,68,68,.1)",color:b.active?"#4ade80":"#ef4444",border:`1px solid ${b.active?"rgba(74,222,128,.25)":"rgba(239,68,68,.25)"}`,borderRadius:100,padding:"2px 10px",fontWeight:600,letterSpacing:.5}}>{b.active?"ACTIVO":"INACTIVO"}</span>
                    </div>
                    <div style={{fontSize:13,color:"rgba(255,255,255,.3)"}}>/{b.slug} · {b.category} · {b.bookings.length} reservas · {b.services.length} servicios</div>
                  </div>
                  <div style={{display:"flex",gap:8}}>
                    <button className="btn btn-ghost btn-sm" onClick={()=>onViewBiz(b.slug)}><Ico n="eye" s={14}/> Ver</button>
                    <button className="btn btn-sm" style={{background:"rgba(212,175,55,.1)",border:"1px solid rgba(212,175,55,.25)",color:"var(--accent)"}} onClick={()=>{setSelBiz(b);setSec("customize")}}><Ico n="palette" s={14} c="var(--accent)"/> Edit</button>
                    <button className={`btn btn-sm ${b.active?"btn-danger":"btn-success"}`} onClick={()=>onUpdate(b.id,{active:!b.active})}>{b.active?"Desactivar":"Activar"}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {sec==="customize" && (
          <div className="anim-fadeIn">
            <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:40,marginBottom:6}}>PERSONALIZAR</h1>
            <p style={{color:"rgba(255,255,255,.35)",marginBottom:36}}>Editor visual sin código</p>
            {!selBiz ? (
              <div>
                <p style={{color:"rgba(255,255,255,.4)",marginBottom:20}}>Selecciona un negocio para editar:</p>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:14}}>
                  {businesses.map(b=>(
                    <div key={b.id} className="glass card-lift" style={{padding:24,cursor:"pointer",textAlign:"center"}} onClick={()=>setSelBiz(b)}>
                      <div style={{fontSize:36,marginBottom:12,color:`rgb(${b.accentRgb})`}}>{b.emoji}</div>
                      <div className="display" style={{fontSize:20}}>{b.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <CustomEditor biz={selBiz} onUpdate={(upd)=>{onUpdate(selBiz.id,upd);setSelBiz(p=>({...p,...upd}));}} onBack={()=>setSelBiz(null)} onView={()=>onViewBiz(selBiz.slug)} />
            )}
          </div>
        )}

        {sec==="analytics" && (
          <div className="anim-fadeIn">
            <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:40,marginBottom:36}}>ANALYTICS</h1>
            <div style={{display:"flex",flexDirection:"column",gap:24}}>
              {businesses.map(b=>{
                const conf=b.bookings.filter(x=>x.status==="confirmed").length;
                const pend=b.bookings.filter(x=>x.status==="pending").length;
                const canc=b.bookings.filter(x=>x.status==="cancelled").length;
                const rev=b.bookings.filter(x=>x.status==="confirmed").reduce((a,bk)=>{const s=b.services.find(x=>x.name===bk.service);return a+(s?.price||0);},0);
                const total=b.bookings.length||1;
                return (
                  <div key={b.id} className="glass" style={{padding:28}}>
                    <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:24}}>
                      <span style={{fontSize:28,color:`rgb(${b.accentRgb})`}}>{b.emoji}</span>
                      <div>
                        <div className="display" style={{fontSize:24}}>{b.fullName}</div>
                        <div style={{fontSize:13,color:"rgba(255,255,255,.3)"}}>/{b.slug}</div>
                      </div>
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:24}}>
                      {[["Total",b.bookings.length,"📊"],["Confirmadas",conf,"✅"],["Pendientes",pend,"⏳"],["Ingresos",`$${rev.toLocaleString()}`,"💰"]].map(([l,v,ic])=>(
                        <div key={l} style={{textAlign:"center",background:"rgba(255,255,255,.03)",borderRadius:12,padding:"16px 8px"}}>
                          <div style={{fontSize:22,marginBottom:6}}>{ic}</div>
                          <div className="display" style={{fontSize:28,color:`rgb(${b.accentRgb})`}}>{v}</div>
                          <div style={{fontSize:11,color:"rgba(255,255,255,.3)"}}>{l}</div>
                        </div>
                      ))}
                    </div>
                    {/* Progress bar */}
                    <div>
                      <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"rgba(255,255,255,.3)",marginBottom:8}}>
                        <span>Tasa de éxito</span>
                        <span>{Math.round(conf/total*100)}%</span>
                      </div>
                      <div style={{height:6,background:"rgba(255,255,255,.06)",borderRadius:3,overflow:"hidden"}}>
                        <div style={{height:"100%",width:`${conf/total*100}%`,background:`linear-gradient(90deg,rgb(${b.accentRgb}),rgba(${b.accentRgb},.5))`,borderRadius:3,transition:"width 1s var(--ease)"}} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {addModal && <AddBizModal onClose={()=>setAddModal(false)} onAdd={b=>{onAdd(b);setAddModal(false);}} />}
    </div>
  );
}

function SuperBizTile({ biz, onToggle, onCustomize, onView, delay }) {
  return (
    <div className="card-lift anim-fadeUp" style={{animationDelay:`${delay}s`,borderRadius:18,overflow:"hidden",background:"var(--surface)",border:"1px solid var(--border)"}}>
      <div style={{height:120,position:"relative",overflow:"hidden"}}>
        <img src={biz.heroImg} alt="" style={{width:"100%",height:"100%",objectFit:"cover",filter:"brightness(.3) saturate(.5)"}} />
        <div style={{position:"absolute",inset:0,background:`linear-gradient(to bottom,transparent,var(--surface))`}} />
        <div style={{position:"absolute",top:12,right:12,fontSize:10,background:biz.active?"rgba(74,222,128,.15)":"rgba(239,68,68,.12)",color:biz.active?"#4ade80":"#ef4444",border:`1px solid ${biz.active?"rgba(74,222,128,.3)":"rgba(239,68,68,.25)"}`,borderRadius:100,padding:"3px 10px",fontWeight:600}}>
          {biz.active?"● ACTIVO":"○ INACTIVO"}
        </div>
        <div style={{position:"absolute",bottom:14,left:16,display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:22,color:`rgb(${biz.accentRgb})`}}>{biz.emoji}</span>
          <span className="display" style={{fontSize:22,color:"#fff"}}>{biz.name}</span>
        </div>
      </div>
      <div style={{padding:"14px 18px 18px"}}>
        <div style={{fontSize:12,color:"rgba(255,255,255,.3)",marginBottom:12}}>/{biz.slug} · {biz.bookings.length} reservas</div>
        <div style={{display:"flex",gap:6}}>
          <button className="btn btn-ghost btn-sm" style={{flex:1,justifyContent:"center"}} onClick={onView}><Ico n="eye" s={12}/>Ver</button>
          <button className="btn btn-sm" style={{flex:2,justifyContent:"center",background:"rgba(212,175,55,.1)",border:"1px solid rgba(212,175,55,.25)",color:"var(--accent)"}} onClick={onCustomize}><Ico n="palette" s={12} c="var(--accent)"/>Edit</button>
          <button className={`btn btn-sm ${biz.active?"btn-danger":"btn-success"}`} onClick={onToggle} style={{flex:1,justifyContent:"center"}}>{biz.active?"Off":"On"}</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   CUSTOM EDITOR
═══════════════════════════════════════════════════════════════ */
function CustomEditor({ biz, onUpdate, onBack, onView }) {
  const [f, setF] = useState({...biz});
  const [tab, setTab] = useState("brand");

  const PRESETS = [
    {name:"Gold Night",accent:"#D4AF37",accentRgb:"212,175,55"},
    {name:"Electric Blue",accent:"#007FFF",accentRgb:"0,127,255"},
    {name:"Ember",accent:"#FF5C38",accentRgb:"255,92,56"},
    {name:"Emerald",accent:"#10B981",accentRgb:"16,185,129"},
    {name:"Amethyst",accent:"#A78BFA",accentRgb:"167,139,250"},
    {name:"Rose",accent:"#F472B6",accentRgb:"244,114,182"},
    {name:"Crimson",accent:"#EF4444",accentRgb:"239,68,68"},
    {name:"Slate",accent:"#94A3B8",accentRgb:"148,163,184"},
  ];

  const save = () => onUpdate({...f});

  const TABS = [{k:"brand",label:"🏷 Marca"},{k:"hero",label:"🖼 Hero"},{k:"accent",label:"🎨 Acento"},{k:"services",label:"⚙️ Servicios"}];

  return (
    <div>
      <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:32,flexWrap:"wrap"}}>
        <button className="btn btn-ghost btn-sm" onClick={onBack}><Ico n="chevL" s={14}/>Negocios</button>
        <div style={{flex:1,display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:20,color:`rgb(${f.accentRgb})`}}>{f.emoji}</span>
          <span className="display" style={{fontSize:24}}>{f.name}</span>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={onView}><Ico n="eye" s={14}/>Preview</button>
        <button className="btn btn-gold" onClick={save}><Ico n="check" s={15} c="#04030a"/>Guardar</button>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",gap:4,background:"rgba(255,255,255,.04)",padding:4,borderRadius:12,width:"fit-content",marginBottom:32}}>
        {TABS.map(t=>(
          <button key={t.k} onClick={()=>setTab(t.k)} style={{background:tab===t.k?"rgba(212,175,55,.12)":"transparent",border:tab===t.k?"1px solid rgba(212,175,55,.25)":"1px solid transparent",color:tab===t.k?"var(--accent)":"rgba(255,255,255,.4)",borderRadius:8,padding:"9px 20px",cursor:"pointer",fontFamily:"'Outfit',sans-serif",fontWeight:500,fontSize:14,whiteSpace:"nowrap",transition:"all .2s"}}>
            {t.label}
          </button>
        ))}
      </div>

      {tab==="brand" && (
        <div className="anim-fadeIn" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,maxWidth:640}}>
          <div style={{gridColumn:"1/-1"}}>
            <span className="inp-label">Nombre completo</span>
            <input className="inp" value={f.fullName} onChange={e=>setF(x=>({...x,fullName:e.target.value}))} />
          </div>
          <div>
            <span className="inp-label">Nombre corto (Display)</span>
            <input className="inp" value={f.name} onChange={e=>setF(x=>({...x,name:e.target.value}))} />
          </div>
          <div>
            <span className="inp-label">Slug URL</span>
            <input className="inp" value={f.slug} onChange={e=>setF(x=>({...x,slug:e.target.value.toLowerCase().replace(/\s/g,"")}))} />
            <p style={{fontSize:11,color:"rgba(255,255,255,.25)",marginTop:5}}>bookflow.app/{f.slug}</p>
          </div>
          <div>
            <span className="inp-label">Emoji / Símbolo</span>
            <input className="inp" value={f.emoji} onChange={e=>setF(x=>({...x,emoji:e.target.value}))} style={{fontSize:22,textAlign:"center"}} />
          </div>
          <div>
            <span className="inp-label">Categoría</span>
            <select className="inp" value={f.category} onChange={e=>setF(x=>({...x,category:e.target.value}))}>
              {["Barbería","Gimnasio","Odontología","Spa","Tatuaje","Coaching","Consultorio","Estética","Nutrición","Fisioterapia"].map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{gridColumn:"1/-1"}}>
            <span className="inp-label">Tagline</span>
            <input className="inp" value={f.tagline} onChange={e=>setF(x=>({...x,tagline:e.target.value}))} />
          </div>
        </div>
      )}

      {tab==="hero" && (
        <div className="anim-fadeIn" style={{display:"flex",flexDirection:"column",gap:18,maxWidth:640}}>
          <div>
            <span className="inp-label">Título Hero (usa \n para salto de línea)</span>
            <textarea className="inp" rows={3} value={f.headline} onChange={e=>setF(x=>({...x,headline:e.target.value}))} style={{resize:"none",fontFamily:"'Bebas Neue',sans-serif",fontSize:22,letterSpacing:".05em"}} />
          </div>
          <div>
            <span className="inp-label">URL Imagen Hero</span>
            <input className="inp" value={f.heroImg} onChange={e=>setF(x=>({...x,heroImg:e.target.value}))} placeholder="https://..." />
            {f.heroImg && <img src={f.heroImg} alt="" style={{marginTop:12,width:"100%",height:160,objectFit:"cover",borderRadius:12,opacity:.8}} />}
          </div>
        </div>
      )}

      {tab==="accent" && (
        <div className="anim-fadeIn" style={{maxWidth:680}}>
          <p style={{color:"rgba(255,255,255,.4)",marginBottom:24,fontSize:14}}>El color de acento define toda la personalidad visual del negocio</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:36}}>
            {PRESETS.map(p=>(
              <div key={p.name} onClick={()=>setF(x=>({...x,accent:p.accent,accentRgb:p.accentRgb}))} style={{borderRadius:14,padding:16,cursor:"pointer",border:`2px solid ${f.accent===p.accent?"rgba(255,255,255,.4)":"transparent"}`,background:"rgba(255,255,255,.03)",transition:"all .2s",display:"flex",flexDirection:"column",gap:10}}>
                <div style={{width:48,height:48,borderRadius:"50%",background:p.accent,boxShadow:`0 4px 16px ${p.accent}66`,margin:"0 auto"}} />
                <div style={{textAlign:"center",fontSize:13,fontWeight:600,color:f.accent===p.accent?"#fff":"rgba(255,255,255,.5)"}}>{p.name}</div>
                {f.accent===p.accent && <div style={{textAlign:"center",fontSize:10,color:"var(--accent)"}}>✦ Seleccionado</div>}
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:14,alignItems:"center"}}>
            <div>
              <span className="inp-label">Color personalizado</span>
              <input type="color" value={f.accent} onChange={e=>setF(x=>({...x,accent:e.target.value}))} style={{width:56,height:48,border:"none",borderRadius:10,cursor:"pointer",background:"none",padding:2}} />
            </div>
            <div style={{flex:1}}>
              <span className="inp-label">Hex</span>
              <input className="inp" value={f.accent} onChange={e=>setF(x=>({...x,accent:e.target.value}))} placeholder="#D4AF37" />
            </div>
          </div>
          <div style={{marginTop:20,padding:16,background:`rgba(${f.accentRgb},.06)`,border:`1px solid rgba(${f.accentRgb},.2)`,borderRadius:12}}>
            <div style={{color:`rgb(${f.accentRgb})`,fontWeight:700,marginBottom:8}}>Preview del acento</div>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              <button className="btn" style={{background:`rgb(${f.accentRgb})`,color:"#0a0800"}}>Botón Primario</button>
              <button className="btn" style={{background:"transparent",border:`1.5px solid rgb(${f.accentRgb})`,color:`rgb(${f.accentRgb})`}}>Botón Outline</button>
              <span style={{color:`rgb(${f.accentRgb})`,fontFamily:"'Bebas Neue',sans-serif",fontSize:32}}>$350</span>
            </div>
          </div>
        </div>
      )}

      {tab==="services" && (
        <div className="anim-fadeIn" style={{maxWidth:700}}>
          <p style={{color:"rgba(255,255,255,.4)",marginBottom:20,fontSize:14}}>Edita todos los servicios del negocio</p>
          {f.services.map((svc,i)=>(
            <div key={svc.id||i} className="glass" style={{padding:"18px 20px",marginBottom:10,display:"grid",gridTemplateColumns:"50px 1fr 90px 80px 36px",gap:12,alignItems:"center",borderRadius:12}}>
              <input className="inp" value={svc.icon} onChange={e=>{const a=[...f.services];a[i]={...a[i],icon:e.target.value};setF(x=>({...x,services:a}));}} style={{fontSize:20,textAlign:"center",padding:"6px 4px"}} />
              <input className="inp" value={svc.name} onChange={e=>{const a=[...f.services];a[i]={...a[i],name:e.target.value};setF(x=>({...x,services:a}));}} placeholder="Nombre" />
              <input className="inp" type="number" value={svc.price} onChange={e=>{const a=[...f.services];a[i]={...a[i],price:Number(e.target.value)};setF(x=>({...x,services:a}));}} placeholder="$" />
              <input className="inp" type="number" value={svc.duration} onChange={e=>{const a=[...f.services];a[i]={...a[i],duration:Number(e.target.value)};setF(x=>({...x,services:a}));}} placeholder="min" />
              <button className="btn btn-danger btn-sm" style={{padding:"6px",width:34,height:34,justifyContent:"center"}} onClick={()=>setF(x=>({...x,services:x.services.filter((_,idx)=>idx!==i)}))}>
                <Ico n="trash" s={13} c="#ef4444" />
              </button>
            </div>
          ))}
          <button className="btn btn-outline btn-sm" style={{borderStyle:"dashed",width:"100%",justifyContent:"center",marginTop:8}} onClick={()=>setF(x=>({...x,services:[...x.services,{id:`sv${Date.now()}`,name:"Nuevo Servicio",price:0,duration:30,desc:"",icon:"✦"}]}))}>
            <Ico n="plus" s={14} c="var(--accent)"/> Agregar Servicio
          </button>
        </div>
      )}

      <div style={{marginTop:36,display:"flex",gap:12,paddingTop:24,borderTop:"1px solid var(--border)"}}>
        <button className="btn btn-gold btn-lg" onClick={save}><Ico n="check" s={16} c="#04030a"/>Guardar Todos los Cambios</button>
        <button className="btn btn-outline" onClick={onView}><Ico n="eye" s={15} c="var(--accent)"/>Ver Landing</button>
      </div>
    </div>
  );
}

function AddBizModal({ onClose, onAdd }) {
  const [f, setF] = useState({
    name:"", fullName:"", slug:"", tagline:"", category:"Barbería", emoji:"✦", active:true,
    accent:"#D4AF37", accentRgb:"212,175,55",
    heroImg:"https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    headline:"Bienvenido a\nNuestro Negocio",
    services:[{id:"sv1",name:"Servicio Principal",price:300,duration:60,desc:"Descripción del servicio",icon:"✦"}],
    staff:[{id:"st1",name:"Profesional",title:"Especialista",emoji:"◉",rating:5.0,cuts:0}],
    gallery:["https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80"],
    reviews:[],
    schedule:{Mon:["09:00","10:00","11:00","14:00","15:00","16:00"],Tue:["09:00","10:00","11:00","14:00","15:00","16:00"],Wed:["09:00","10:00","11:00","14:00","15:00","16:00"],Thu:["09:00","10:00","11:00","14:00","15:00","16:00"],Fri:["09:00","10:00","11:00","14:00","15:00","16:00"],Sat:["10:00","11:00","12:00"],Sun:[]},
    bookings:[],
    admin:{email:"",password:""},
  });

  const submit = () => {
    if(!f.name||!f.slug||!f.admin.email||!f.admin.password) return;
    onAdd({...f, id:f.slug, fullName:f.fullName||f.name});
  };

  return (
    <div className="overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal" style={{maxWidth:540}}>
        <button className="modal-x" onClick={onClose}>✕</button>
        <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:30,marginBottom:28}}>NUEVO NEGOCIO</h2>
        <div style={{display:"grid",gridTemplateColumns:"70px 1fr",gap:14,marginBottom:14}}>
          <div><span className="inp-label">Emoji</span><input className="inp" value={f.emoji} onChange={e=>setF(x=>({...x,emoji:e.target.value}))} style={{fontSize:22,textAlign:"center"}} /></div>
          <div><span className="inp-label">Nombre *</span><input className="inp" value={f.name} onChange={e=>setF(x=>({...x,name:e.target.value,fullName:e.target.value,slug:e.target.value.toLowerCase().replace(/\s+/g,"")}))} placeholder="Mi Negocio" /></div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
          <div>
            <span className="inp-label">Slug URL *</span>
            <input className="inp" value={f.slug} onChange={e=>setF(x=>({...x,slug:e.target.value.toLowerCase().replace(/\s/g,"")}))} placeholder="minegocio" />
            <p style={{fontSize:10,color:"rgba(255,255,255,.2)",marginTop:4}}>bookflow.app/{f.slug}</p>
          </div>
          <div>
            <span className="inp-label">Categoría</span>
            <select className="inp" value={f.category} onChange={e=>setF(x=>({...x,category:e.target.value}))}>
              {["Barbería","Gimnasio","Odontología","Spa","Tatuaje","Coaching","Consultorio","Estética"].map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div style={{marginBottom:14}}><span className="inp-label">Tagline</span><input className="inp" value={f.tagline} onChange={e=>setF(x=>({...x,tagline:e.target.value}))} placeholder="Tu eslogan aquí" /></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:24}}>
          <div><span className="inp-label">Email Admin *</span><input className="inp" type="email" value={f.admin.email} onChange={e=>setF(x=>({...x,admin:{...x.admin,email:e.target.value}}))} placeholder="admin@negocio.com" /></div>
          <div><span className="inp-label">Contraseña Admin *</span><input className="inp" type="password" value={f.admin.password} onChange={e=>setF(x=>({...x,admin:{...x.admin,password:e.target.value}}))} placeholder="••••••••" /></div>
        </div>
        <div style={{display:"flex",gap:10}}>
          <button className="btn btn-ghost" style={{flex:1,justifyContent:"center"}} onClick={onClose}>Cancelar</button>
          <button className="btn btn-gold" style={{flex:2,justifyContent:"center"}} onClick={submit} disabled={!f.name||!f.slug||!f.admin.email||!f.admin.password}>
            <Ico n="plus" s={15} c="#04030a"/> Crear Negocio
          </button>
        </div>
      </div>
    </div>
  );
}
