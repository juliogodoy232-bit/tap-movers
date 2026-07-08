import { useState, useEffect, useRef } from "react";
import { RunableBadge } from "@runablehq/website-runtime";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Review {
  text: string;
  author: string;
  location: string;
}

// ─── Albums Data ──────────────────────────────────────────────────────────────
interface Album {
  id: string;
  title: string;
  subtitle: string;
  cover: string;
  photos: { src: string; alt: string }[];
}

const ALBUMS: Album[] = [
  {
    id: "album1",
    title: "Same Day Call",
    subtitle: "Auburn → Bothell",
    cover: "/albums/a1-1.jpg",
    photos: [
      { src: "/albums/a1-1.jpg", alt: "Same Day Call — Auburn to Bothell" },
      { src: "/albums/a1-2.jpg", alt: "Same Day Call — Auburn to Bothell" },
      { src: "/albums/a1-3.jpg", alt: "Same Day Call — Auburn to Bothell" },
      { src: "/albums/a1-4.jpg", alt: "Same Day Call — Auburn to Bothell" },
      { src: "/albums/a1-5.jpg", alt: "Same Day Call — Auburn to Bothell" },
    ],
  },
  {
    id: "album2",
    title: "Puyallup to Summer",
    subtitle: "Full Home Move",
    cover: "/albums/a2-1.jpg",
    photos: [
      { src: "/albums/a2-1.jpg", alt: "Puyallup to Summer" },
      { src: "/albums/a2-2.jpg", alt: "Puyallup to Summer" },
      { src: "/albums/a2-3.jpg", alt: "Puyallup to Summer" },
      { src: "/albums/a2-4.jpg", alt: "Puyallup to Summer" },
      { src: "/albums/a2-5.jpg", alt: "Puyallup to Summer" },
      { src: "/albums/a2-6.jpg", alt: "Puyallup to Summer" },
      { src: "/albums/a2-7.jpg", alt: "Puyallup to Summer" },
      { src: "/albums/a2-8.jpg", alt: "Puyallup to Summer" },
    ],
  },
  {
    id: "album3",
    title: "Heavy Lifting Delivery",
    subtitle: "Customized Pick Up & Delivery",
    cover: "/albums/a3-1.jpg",
    photos: [
      { src: "/albums/a3-1.jpg", alt: "Heavy Lifting Delivery" },
      { src: "/albums/a3-2.jpg", alt: "Heavy Lifting Delivery" },
      { src: "/albums/a3-3.jpg", alt: "Heavy Lifting Delivery" },
      { src: "/albums/a3-4.jpg", alt: "Heavy Lifting Delivery" },
      { src: "/albums/a3-5.jpg", alt: "Heavy Lifting Delivery" },
      { src: "/albums/a3-6.jpg", alt: "Heavy Lifting Delivery" },
      { src: "/albums/a3-7.jpg", alt: "Heavy Lifting Delivery" },
      { src: "/albums/a3-8.jpg", alt: "Heavy Lifting Delivery" },
    ],
  },
  {
    id: "album4",
    title: "The Big One",
    subtitle: "Seattle → Olympia — 4-Man Crew",
    cover: "/albums/a4-1.jpg",
    photos: [
      { src: "/albums/a4-1.jpg", alt: "Seattle to Olympia" },
      { src: "/albums/a4-2.jpg", alt: "Seattle to Olympia" },
      { src: "/albums/a4-3.jpg", alt: "Seattle to Olympia" },
      { src: "/albums/a4-4.jpg", alt: "Seattle to Olympia" },
      { src: "/albums/a4-5.jpg", alt: "Seattle to Olympia" },
      { src: "/albums/a4-6.jpg", alt: "Seattle to Olympia" },
      { src: "/albums/a4-7.jpg", alt: "Seattle to Olympia" },
      { src: "/albums/a4-8.jpg", alt: "Seattle to Olympia" },
      { src: "/albums/a4-9.jpg", alt: "Seattle to Olympia" },
      { src: "/albums/a4-10.jpg", alt: "Seattle to Olympia" },
    ],
  },
];

// ─── Data ─────────────────────────────────────────────────────────────────────
const REVIEWS: Review[] = [
  {
    text: "TAP MOVERS did an amazing job with our move. They were on time, professional, and handled all our furniture with care. Highly recommend!",
    author: "Maria G.",
    location: "Seattle, WA",
  },
  {
    text: "Same day call from Auburn to Bothell — they showed up fast and handled everything perfectly. Great crew!",
    author: "Carlos M.",
    location: "Auburn, WA",
  },
  {
    text: "From Puyallup to Summer. Big move, smooth process. These guys know what they're doing.",
    author: "Jenna P.",
    location: "Puyallup, WA",
  },
  {
    text: "Heavy lifting delivery with a customized time frame — they picked up and delivered exactly when I needed. No stress at all.",
    author: "Derek T.",
    location: "Federal Way, WA",
  },
  {
    text: "A special big one. From Seattle to Olympia. 4-guy crew. The truck was full from beginning to end. Incredible team.",
    author: "Samira L.",
    location: "Olympia, WA",
  },
  {
    text: "TAP MOVERS handled our hot tub relocation perfectly. I was worried but they made it look easy.",
    author: "Tony R.",
    location: "Bellevue, WA",
  },
];

const GALLERY_IMAGES = [
  { src: "/collage-team.jpg", alt: "TAP MOVERS — Team & trucks" },
  { src: "/tayron-truck.jpg", alt: "TAP MOVERS — Ready for action" },
  { src: "/truck-packed1.jpg", alt: "Fully loaded & secured" },
  { src: "/truck-packed2.jpg", alt: "Organized cargo — every move" },
  { src: "/truck-tools.jpg", alt: "Heavy equipment handled" },
  { src: "/truck-rear.jpg", alt: "Liftgate ready to load" },
  { src: "/truck-loaded.jpg", alt: "Interior packed tight" },
  { src: "/truck-boxes.jpg", alt: "Boxes organized & ready" },
  { src: "/truck-interior-dark.jpg", alt: "Furniture loaded & strapped" },
  { src: "/truck-night.jpg", alt: "Working all hours" },
  { src: "/house-move-night.jpg", alt: "Full house move — nighttime job" },
  { src: "/house-boxes-night.jpg", alt: "Big move in progress" },
  { src: "/team-stairs.jpg", alt: "Team on the job" },
  { src: "/garage-move.jpg", alt: "Garage & storage cleanout" },
  { src: "/moving-boxes.jpg", alt: "Apartment move" },
  { src: "/bedroom-setup.jpg", alt: "Bedroom furniture delivery" },
  { src: "/apartment-boxes.jpg", alt: "Packed & ready to go" },
  { src: "/storage-boxes.jpg", alt: "Full load secured" },
  { src: "/photo-17.jpg", alt: "On the move" },
  { src: "/photo-18.jpg", alt: "Ready to roll" },
  { src: "/photo-19.jpg", alt: "Loading up" },
  { src: "/photo-20.jpg", alt: "Full service move" },
  { src: "/photo-21.jpg", alt: "Job in progress" },
  { src: "/photo-22.jpg", alt: "TAP MOVERS crew" },
  { src: "/photo-23.jpg", alt: "Careful handling" },
  { src: "/photo-24.jpg", alt: "Packed & secured" },
  { src: "/photo-25.jpg", alt: "Delivery day" },
  { src: "/photo-26.jpg", alt: "Move complete" },
  { src: "/hottub-1.jpg", alt: "Hot tub move — specialty service" },
  { src: "/hottub-2.jpg", alt: "Hot tub detail — careful handling" },
  { src: "/hottub-placed.jpg", alt: "Hot tub delivered & placed" },
  { src: "/luxury-estate.jpg", alt: "Luxury estate delivery" },
  { src: "/hottub-carry.jpg", alt: "Heavy lift — no problem" },
  { src: "/hottub-cover.jpg", alt: "Specialty item relocation" },
  { src: "/truck-mattress.jpg", alt: "Furniture wrapped & loaded" },
  { src: "/final-1.jpg", alt: "Professional move" },
  { src: "/final-2.jpg", alt: "Team at work" },
  { src: "/final-3.jpg", alt: "Every job done right" },
  { src: "/final-4.jpg", alt: "On location" },
  { src: "/final-5.jpg", alt: "Full service moving" },
  { src: "/final-6.jpg", alt: "Ready to deliver" },
  { src: "/final-7.jpg", alt: "TAP MOVERS crew" },
  { src: "/final-8.jpg", alt: "Move in progress" },
  { src: "/final-9.jpg", alt: "Loaded & secured" },
  { src: "/final-10.jpg", alt: "Job complete" },
];

// ─── Icons ────────────────────────────────────────────────────────────────────
const PhoneIcon = ({ size = 22 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
    <rect x="2" y="4" width="20" height="16" rx="2" />
  </svg>
);

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" />
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 6 6 18" /><path d="m6 6 12 12" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const ChevronLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const TruckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-[#F97316]">
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
    <path d="M15 18H9" />
    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
    <circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" />
  </svg>
);

const PackageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-[#F97316]">
    <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
    <path d="M12 22V12" /><polyline points="3.29 7 12 12 20.71 7" /><path d="m7.5 4.27 9 5.15" />
  </svg>
);

const DumbbellIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-[#F97316]">
    <path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z" />
    <path d="m9.187 15.226-1.768 1.767a2 2 0 1 0-2.829 2.829l2.828 2.828a2 2 0 0 0 2.829-2.828l1.768 1.767a2 2 0 1 0 2.828-2.828z" />
    <path d="m12 12-4 4" />
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-[#F97316]">
    <path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  </svg>
);

const BuildingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-[#F97316]">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <path d="M9 9h6" /><path d="M9 13h6" /><path d="M9 17h6" /><path d="M9 5v2" /><path d="M15 5v2" />
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-[#F97316]">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const StarIcon = ({ filled = false, size = 18 }: { filled?: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "#F97316" : "none"} stroke={filled ? "none" : "currentColor"} strokeWidth="2">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const StarFillBlack = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="fill-black text-black" aria-hidden="true">
    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
  </svg>
);

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [openAlbum, setOpenAlbum] = useState<Album | null>(null);
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "", date: "",
    from: "", to: "", type: "", details: "",
  });
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reveal animation observer
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600&display=swap');
      .font-display { font-family: 'Barlow Condensed', sans-serif; }
      .font-body { font-family: 'Inter', sans-serif; }
      .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
      .reveal.visible { opacity: 1; transform: none; }
      .reveal-left { opacity: 0; transform: translateX(-24px); transition: opacity 0.6s ease, transform 0.6s ease; }
      .reveal-left.visible { opacity: 1; transform: none; }
      .delay-100 { transition-delay: 0.1s; }
      .delay-200 { transition-delay: 0.2s; }
      .delay-300 { transition-delay: 0.3s; }
      .delay-400 { transition-delay: 0.4s; }
      .delay-500 { transition-delay: 0.5s; }
      .delay-600 { transition-delay: 0.6s; }
      .orange-line { width: 40px; height: 3px; background: #F97316; margin-bottom: 16px; }
      * { font-family: 'Inter', sans-serif; }
      h1, h2, h3, .font-display { font-family: 'Barlow Condensed', sans-serif; }
    `;
    document.head.appendChild(style);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const timer = setInterval(() => {
      document.querySelectorAll(".reveal:not(.visible), .reveal-left:not(.visible)").forEach((el) => observer.observe(el));
    }, 500);

    return () => { clearInterval(timer); observer.disconnect(); document.head.removeChild(style); };
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello TAP MOVERS! I'd like a quote:\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nDate: ${formData.date}\nFrom: ${formData.from}\nTo: ${formData.to}\nType: ${formData.type}\nDetails: ${formData.details}`;
    window.open(`https://wa.me/12063131604?text=${encodeURIComponent(msg)}`, "_blank");
    setFormSent(true);
  };

  const prevReview = () => setReviewIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
  const nextReview = () => setReviewIndex((i) => (i + 1) % REVIEWS.length);

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#about", label: "About Us" },
    { href: "#estimate", label: "Estimate" },
    { href: "#albums", label: "Jobs" },
    { href: "#gallery", label: "Gallery" },
    { href: "#quote", label: "Quote" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', sans-serif", background: "#0A0A0A", color: "#fff" }}>
      {/* ── NAV ─────────────────────────────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{ background: scrolled ? "#0A0A0A" : "transparent", borderBottom: scrolled ? "1px solid #222" : "none" }}
      >
        <div className="w-full px-6 md:px-24 py-4 flex items-center justify-between">
          <a href="#">
            <img alt="TAP MOVERS" className="h-14 w-auto object-contain" src="/logo.png" />
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium uppercase tracking-widest transition-colors" style={{ color: "#A3A3A3" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#A3A3A3")}
              >
                {l.label}
              </a>
            ))}
            <a href="tel:+12063131604" className="font-display text-lg px-6 py-2 tracking-wider transition-colors"
              style={{ background: "#F97316", color: "#000" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#EA6A00")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#F97316")}
            >
              Call Now
            </a>
          </div>
          <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden" style={{ background: "#0A0A0A", borderTop: "1px solid #222" }}>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="block px-6 py-4 text-sm uppercase tracking-widest" style={{ color: "#A3A3A3", borderBottom: "1px solid #111" }}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a href="tel:+12063131604" className="block px-6 py-4 font-display text-xl tracking-wider" style={{ background: "#F97316", color: "#000" }}>
              +1 (206) 313-1604
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img alt="TAP MOVERS" className="w-full h-full object-cover object-center" src="/hero-ai.png" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #0A0A0A, rgba(10,10,10,0.85), rgba(10,10,10,0.4))" }} />
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ background: "#F97316" }} />
        <div className="relative w-full px-6 md:px-24 pt-32 pb-24">
          <div style={{ maxWidth: "48rem" }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 reveal-left visible" style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)" }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#F97316" }} />
              <span className="text-sm font-medium uppercase tracking-widest" style={{ color: "#F97316" }}>Federal Way, WA — Available 7am–12am</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl leading-none text-white reveal-left delay-100 visible">MOVING MADE</h1>
            <h1 className="font-display text-5xl md:text-7xl leading-none reveal-left delay-200 visible">
              <span style={{ color: "#F97316" }}>EASY.</span> <span className="text-white">RELIABLE.</span>
            </h1>
            <p className="mt-8 text-lg md:text-xl max-w-xl leading-relaxed reveal delay-300 visible" style={{ color: "#A3A3A3" }}>
              Professional moving and transportation services at affordable, personalized prices. Punctual and careful — every time.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 reveal delay-400 visible">
              <a href="tel:+12063131604" className="flex items-center gap-3 font-display text-2xl px-10 py-4 tracking-wider transition-colors group"
                style={{ background: "#F97316", color: "#000" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#EA6A00")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#F97316")}
              >
                <PhoneIcon />
                +1 (206) 313-1604
              </a>
              <a href="#services" className="flex items-center gap-3 font-display text-2xl px-10 py-4 tracking-wider transition-colors"
                style={{ border: "1px solid rgba(255,255,255,0.2)", color: "#fff" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#F97316"; e.currentTarget.style.color = "#F97316"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; e.currentTarget.style.color = "#fff"; }}
              >
                Our Services <ArrowRightIcon />
              </a>
            </div>
            <div className="mt-16 flex flex-wrap gap-10 reveal delay-500 visible">
              {[
                { val: "7AM", label: "We open early" },
                { val: "12AM", label: "Until midnight" },
                { val: "7/7", label: "Every day of the week" },
              ].map((s) => (
                <div key={s.val}>
                  <div className="font-display text-4xl" style={{ color: "#F97316" }}>{s.val}</div>
                  <div className="text-sm mt-1" style={{ color: "#A3A3A3" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <a href="#services" className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce transition-colors"
          style={{ color: "#A3A3A3" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#F97316")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#A3A3A3")}
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDownIcon />
        </a>
      </section>

      {/* ── SERVICES ────────────────────────────────────────────────────────── */}
      <section id="services" className="py-24" style={{ background: "#0A0A0A" }}>
        <div className="w-full px-6 md:px-24">
          <div className="mb-16">
            <div className="orange-line reveal-left" />
            <h2 className="font-display text-4xl md:text-6xl text-white reveal-left delay-100">OUR</h2>
            <h2 className="font-display text-4xl md:text-6xl reveal-left delay-200" style={{ color: "#F97316" }}>SERVICES</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "#222" }}>
            {[
              { Icon: TruckIcon, title: "Delivery", desc: "Fast and reliable deliveries to any destination across Washington State. We get your items there safely and on time.", delay: "delay-100" },
              { Icon: PackageIcon, title: "Moving", desc: "Full moving service for houses, apartments, and offices. We handle everything from packing to placement at your new location.", delay: "delay-200" },
              { Icon: DumbbellIcon, title: "Heavy Lifting", desc: "Got a hot tub, safe, piano or gym equipment? Our team specializes in heavy and oversized items.", delay: "delay-300" },
              { Icon: TrashIcon, title: "Haul Away", desc: "Need to clear out old furniture, appliances, or junk? We'll haul it away quickly and responsibly.", delay: "delay-100" },
              { Icon: BuildingIcon, title: "Commercial", desc: "Office moves, retail relocations, and commercial deliveries handled with minimal downtime.", delay: "delay-200" },
              { Icon: ShieldIcon, title: "Special Items", desc: "Antiques, artwork, electronics and valuables get extra care. White-glove service when it matters most.", delay: "delay-300" },
            ].map(({ Icon, title, desc, delay }) => (
              <div key={title} className={`p-8 group transition-colors reveal ${delay}`} style={{ background: "#111" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#1A1A1A")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#111")}
              >
                <div className="w-12 h-12 flex items-center justify-center mb-6 transition-colors" style={{ background: "rgba(249,115,22,0.1)" }}>
                  <Icon />
                </div>
                <h3 className="font-display text-2xl text-white mb-3 tracking-wide">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#A3A3A3" }}>{desc}</p>
              </div>
            ))}
          </div>
          {/* Ready to move card */}
          <div className="mt-px" style={{ background: "#222" }}>
            <div className="p-8 flex flex-col justify-between reveal" style={{ background: "#F97316" }}>
              <div>
                <h3 className="font-display text-3xl text-black mb-3 tracking-wide">READY TO MOVE?</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.7)" }}>Contact us now and get a personalized quote.</p>
              </div>
              <a href="tel:+12063131604" className="mt-8 flex items-center gap-2 font-display text-xl text-black px-6 py-3 tracking-wider w-fit transition-colors"
                style={{ border: "2px solid #000" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#000"; e.currentTarget.style.color = "#F97316"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#000"; }}
              >
                <PhoneIcon size={18} /> Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ───────────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 relative overflow-hidden" style={{ background: "#111" }}>
        <div className="absolute right-0 top-0 w-64 h-full skew-x-12 translate-x-32" style={{ background: "rgba(249,115,22,0.05)" }} />
        <div className="w-full px-6 md:px-24 relative">
          {/* Welcome header */}
          <div className="mb-16">
            <div className="orange-line reveal-left" />
            <h2 className="font-display text-4xl md:text-6xl text-white leading-none reveal-left delay-100">WELCOME TO</h2>
            <h2 className="font-display text-4xl md:text-6xl leading-none reveal-left delay-200" style={{ color: "#F97316" }}>TAP MOVERS</h2>
            <p className="mt-2 font-display text-2xl text-white reveal delay-300">Moving Made Easy – Professional, Reliable &amp; Stress-Free</p>
          </div>

          {/* Welcome text */}
          <div className="mb-16 max-w-3xl reveal delay-100">
            <p className="text-base leading-relaxed mb-4" style={{ color: "#A3A3A3" }}>
              Hello, and blessings!
            </p>
            <p className="text-base leading-relaxed" style={{ color: "#A3A3A3" }}>
              Welcome to TAP MOVERS, where customer satisfaction is our top priority. We are a team of dedicated Christian professionals who take pride in providing honest, respectful, and dependable moving services. With over 7 years of experience, we're committed to making every move smooth and worry-free.
            </p>
          </div>

          {/* Services grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px mb-px reveal" style={{ background: "#222" }}>
            {/* Moving Services */}
            <div className="p-8" style={{ background: "#0A0A0A" }}>
              <div className="flex items-center gap-3 mb-5">
                <TruckIcon />
                <h3 className="font-display text-xl text-white tracking-wide">Moving Services</h3>
              </div>
              <ul className="space-y-2">
                {["Residential & apartment moves","Office relocations","Packing & unpacking","Furniture assembly & disassembly","Storage unit moves","Donation runs"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm" style={{ color: "#A3A3A3" }}>
                    <span className="mt-1.5 w-2 h-2 flex-shrink-0" style={{ background: "#F97316" }} />{item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Delivery */}
            <div className="p-8" style={{ background: "#0A0A0A" }}>
              <div className="flex items-center gap-3 mb-5">
                <PackageIcon />
                <h3 className="font-display text-xl text-white tracking-wide">Delivery Services</h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "#A3A3A3" }}>
                Purchased furniture or appliances? We will pick them up and safely deliver them to your home.
              </p>
            </div>
            {/* Heavy Lifting */}
            <div className="p-8" style={{ background: "#0A0A0A" }}>
              <div className="flex items-center gap-3 mb-5">
                <DumbbellIcon />
                <h3 className="font-display text-xl text-white tracking-wide">Heavy Lifting</h3>
              </div>
              <p className="text-sm mb-3" style={{ color: "#A3A3A3" }}>We specialize in moving:</p>
              <ul className="space-y-2">
                {["Pianos","Hot tubs","Bathtubs","Refrigerators","Generators","Safes","Other large and heavy items"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm" style={{ color: "#A3A3A3" }}>
                    <span className="mt-1.5 w-2 h-2 flex-shrink-0" style={{ background: "#F97316" }} />{item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Haul Away */}
            <div className="p-8" style={{ background: "#0A0A0A" }}>
              <div className="flex items-center gap-3 mb-5">
                <TrashIcon />
                <h3 className="font-display text-xl text-white tracking-wide">Haul-Away Services</h3>
              </div>
              <p className="text-sm mb-3" style={{ color: "#A3A3A3" }}>We remove unwanted:</p>
              <ul className="space-y-2">
                {["Mattresses","Furniture","Washers & dryers","Appliances","Household junk"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm" style={{ color: "#A3A3A3" }}>
                    <span className="mt-1.5 w-2 h-2 flex-shrink-0" style={{ background: "#F97316" }} />{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px mb-px" style={{ background: "#222" }}>
            <div className="p-8" style={{ background: "#0A0A0A" }}>
              <h3 className="font-display text-2xl text-white mb-5 tracking-wide reveal">Why Choose TAP MOVERS?</h3>
              <ul className="space-y-3">
                {[
                  "Affordable and competitive pricing",
                  "Same-day bookings available",
                  "Always on time",
                  "Professional, polite, and respectful movers",
                  "Fully committed to high-quality customer service",
                ].map((item, i) => (
                  <li key={i} className={`flex items-start gap-3 reveal delay-${(i + 1) * 100}`}>
                    <span className="mt-1.5 w-3 h-3 flex-shrink-0" style={{ background: "#F97316" }} />
                    <span className="text-base" style={{ color: "#A3A3A3" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Payment Methods */}
            <div className="p-8" style={{ background: "#0A0A0A" }}>
              <h3 className="font-display text-2xl text-white mb-5 tracking-wide reveal">Payment Methods Accepted</h3>
              <div className="flex flex-wrap gap-3">
                {["Cash","Zelle","Debit & Credit Cards","Venmo","Cash App","And more"].map((method) => (
                  <span key={method} className="px-4 py-2 text-sm font-medium" style={{ background: "#1A1A1A", border: "1px solid #333", color: "#A3A3A3" }}>
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bible verse */}
          <div className="p-8 reveal" style={{ background: "#0A0A0A", borderTop: "2px solid #F97316" }}>
            <p className="text-lg md:text-xl italic text-white leading-relaxed mb-2">
              "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go."
            </p>
            <p style={{ color: "#F97316" }} className="font-display text-lg tracking-wide">— Joshua 1:9</p>
            <p className="mt-4 text-sm" style={{ color: "#A3A3A3" }}>Thank you for trusting TAP MOVERS. We look forward to serving you!</p>
          </div>

          {/* Team photos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px mt-px reveal" style={{ background: "#222" }}>
            <div className="relative overflow-hidden h-72">
              <img alt="Tayron - TAP MOVERS" className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500" src="/tayron-truck.jpg" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }} />
              <div className="absolute bottom-4 left-4">
                <div className="font-display text-xl text-white">TAYRON</div>
                <div className="text-xs uppercase tracking-widest" style={{ color: "#F97316" }}>Owner & Operator</div>
              </div>
            </div>
            <div className="relative overflow-hidden h-72">
              <img alt="TAP MOVERS team" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src="/team-stairs.jpg" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }} />
              <div className="absolute bottom-4 left-4">
                <div className="font-display text-xl text-white">ON THE JOB</div>
                <div className="text-xs uppercase tracking-widest" style={{ color: "#F97316" }}>Every move counts</div>
              </div>
            </div>
            <div className="relative overflow-hidden h-72">
              <img alt="TAP MOVERS team member" className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500" src="/team-member.jpg" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }} />
              <div className="absolute bottom-4 left-4">
                <div className="font-display text-xl text-white">THE TEAM</div>
                <div className="text-xs uppercase tracking-widest" style={{ color: "#F97316" }}>Professionals</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ESTIMATE SAMPLE ─────────────────────────────────────────────────── */}
      <section id="estimate" className="py-24" style={{ background: "#0A0A0A" }}>
        <div className="w-full px-6 md:px-24">
          <div className="orange-line reveal-left" />
          <h2 className="font-display text-4xl md:text-6xl text-white leading-none reveal-left delay-100">MOVING SERVICE</h2>
          <h2 className="font-display text-4xl md:text-6xl leading-none reveal-left delay-200 mb-12" style={{ color: "#F97316" }}>ESTIMATE</h2>

          <div className="max-w-2xl reveal" style={{ background: "#111", border: "1px solid #222" }}>
            {/* Header */}
            <div className="px-8 py-6" style={{ borderBottom: "1px solid #222" }}>
              <div className="font-display text-3xl text-white tracking-wide">TAP MOVER'S</div>
              <div className="text-sm mt-1 uppercase tracking-widest" style={{ color: "#F97316" }}>Moving Service Estimate</div>
            </div>

            {/* Cost breakdown */}
            <div className="px-8 py-6" style={{ borderBottom: "1px solid #222" }}>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-white">Hourly Rate: X3</span>
                  <span className="font-display text-xl" style={{ color: "#F97316" }}>$450.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span style={{ color: "#A3A3A3" }}>Moving Date Deposit</span>
                  <span className="text-white">$100.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span style={{ color: "#A3A3A3" }}>30% Discount on Mileage &amp; Fuel</span>
                  <span style={{ color: "#F97316" }}>–$70.00</span>
                </div>
                <div className="flex justify-between items-center pt-3 mt-3" style={{ borderTop: "1px solid #333" }}>
                  <span className="font-display text-xl text-white tracking-wide">Total Estimated Cost</span>
                  <span className="font-display text-2xl" style={{ color: "#F97316" }}>$520.00</span>
                </div>
              </div>
            </div>

            {/* Includes */}
            <div className="px-8 py-6" style={{ borderBottom: "1px solid #222" }}>
              <h4 className="font-display text-lg text-white tracking-wide mb-4">Your Move Includes:</h4>
              <ul className="space-y-2">
                {[
                  "26-ft Box Truck (1)",
                  "Two Professional Movers",
                  "Professional Moving Equipment & Supplies",
                  "Packing & Unpacking Assistance",
                  "Furniture Disassembly & Reassembly",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm" style={{ color: "#A3A3A3" }}>
                    <span className="mt-1.5 w-2 h-2 flex-shrink-0" style={{ background: "#F97316" }} />{item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Notes */}
            <div className="px-8 py-6" style={{ borderBottom: "1px solid #222", background: "#0A0A0A" }}>
              <h4 className="font-display text-base text-white tracking-wide mb-3">Please Note:</h4>
              <ul className="space-y-2">
                {[
                  "Boxes, packing materials, and bags are not included.",
                  "Final charges may vary if the move exceeds the estimated time or additional services are requested.",
                ].map((note) => (
                  <li key={note} className="text-sm leading-relaxed" style={{ color: "#A3A3A3" }}>• {note}</li>
                ))}
              </ul>
            </div>

            {/* Signature */}
            <div className="px-8 py-6">
              <p className="text-sm mb-4" style={{ color: "#A3A3A3" }}>
                Thank you for choosing TAP MOVER'S. We appreciate the opportunity to serve you and look forward to making your move smooth and stress-free.
              </p>
              <p className="text-sm mb-1" style={{ color: "#A3A3A3" }}>Sincerely,</p>
              <div className="font-display text-lg text-white">Tayron Suazo</div>
              <div className="text-xs uppercase tracking-widest" style={{ color: "#F97316" }}>CEO &amp; Team Leader — TAP MOVER'S</div>
            </div>
          </div>

          <div className="mt-8 reveal delay-200">
            <a href="#quote" className="inline-flex items-center gap-3 font-display text-xl px-8 py-4 tracking-wider transition-colors"
              style={{ background: "#F97316", color: "#000" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#EA6A00")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#F97316")}
            >
              Get Your Own Quote <ArrowRightIcon />
            </a>
          </div>
        </div>
      </section>

      {/* ── ALBUMS ──────────────────────────────────────────────────────────── */}
      <section id="albums" className="py-24" style={{ background: "#111" }}>
        <div className="w-full px-6 md:px-24">
          <div className="mb-12">
            <div className="orange-line reveal-left" />
            <h2 className="font-display text-4xl md:text-6xl text-white reveal-left delay-100">FEATURED</h2>
            <h2 className="font-display text-4xl md:text-6xl reveal-left delay-200" style={{ color: "#F97316" }}>JOBS</h2>
            <p className="mt-3 text-sm reveal delay-300" style={{ color: "#A3A3A3" }}>Click an album to see all photos</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px reveal" style={{ background: "#222" }}>
            {ALBUMS.map((album, i) => (
              <div key={album.id}
                className={`relative overflow-hidden cursor-pointer group reveal delay-${(i % 2 + 1) * 100}`}
                style={{ height: "320px" }}
                onClick={() => setOpenAlbum(album)}
              >
                <img src={album.cover} alt={album.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 transition-all duration-300" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)" }} />
                {/* Orange left bar on hover */}
                <div className="absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 group-hover:w-1.5" style={{ background: "#F97316" }} />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-xs uppercase tracking-widest mb-1 transition-colors" style={{ color: "#F97316" }}>{album.subtitle}</div>
                  <div className="font-display text-3xl text-white tracking-wide">{album.title}</div>
                  <div className="mt-2 flex items-center gap-2 text-sm" style={{ color: "#A3A3A3" }}>
                    <span>{album.photos.length} photos</span>
                    <span style={{ color: "#F97316" }}>→ View album</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ALBUM MODAL ─────────────────────────────────────────────────────── */}
      {openAlbum && (
        <div className="fixed inset-0 z-[90] flex flex-col" style={{ background: "rgba(0,0,0,0.97)" }}>
          {/* Header */}
          <div className="flex items-center justify-between px-6 md:px-12 py-5 flex-shrink-0" style={{ borderBottom: "1px solid #222" }}>
            <div>
              <div className="text-xs uppercase tracking-widest mb-0.5" style={{ color: "#F97316" }}>{openAlbum.subtitle}</div>
              <div className="font-display text-2xl text-white tracking-wide">{openAlbum.title}</div>
            </div>
            <button onClick={() => setOpenAlbum(null)} className="w-10 h-10 flex items-center justify-center text-white transition-colors"
              style={{ border: "1px solid #333" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#F97316"; e.currentTarget.style.color = "#F97316"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#333"; e.currentTarget.style.color = "#fff"; }}
            >✕</button>
          </div>
          {/* Photos grid */}
          <div className="flex-1 overflow-y-auto p-6 md:p-10">
            <div className="columns-2 md:columns-3 gap-3 space-y-3">
              {openAlbum.photos.map((photo, i) => (
                <div key={i} className="break-inside-avoid cursor-pointer group relative overflow-hidden" onClick={() => setLightbox(photo.src)}>
                  <img src={photo.src} alt={photo.alt} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center" style={{ background: "rgba(249,115,22,0.15)" }}>
                    <span className="text-white text-2xl">⤢</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── GALLERY ─────────────────────────────────────────────────────────── */}
      <section id="gallery" className="py-24" style={{ background: "#0A0A0A" }}>
        <div className="w-full px-6 md:px-24">
          <div className="mb-12">
            <div className="orange-line reveal-left" />
            <h2 className="font-display text-4xl md:text-6xl text-white reveal-left delay-100">OUR</h2>
            <h2 className="font-display text-4xl md:text-6xl reveal-left delay-200" style={{ color: "#F97316" }}>WORK</h2>
            <p className="mt-3 text-sm reveal delay-300" style={{ color: "#A3A3A3" }}>Click any photo to view full size</p>
          </div>
          <div className="columns-2 md:columns-3 lg:columns-4 gap-2 space-y-2 reveal">
            {GALLERY_IMAGES.map(({ src, alt }) => (
              <div key={src} className="break-inside-avoid cursor-pointer group relative overflow-hidden" onClick={() => setLightbox(src)}>
                <img alt={alt} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" src={src} loading="lazy" />
                <div className="absolute inset-0 flex items-end transition-colors duration-300" style={{ background: "rgba(0,0,0,0)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0.4)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0)")}
                >
                  <span className="font-display text-sm text-white tracking-wide p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">{alt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIGHTBOX ────────────────────────────────────────────────────────── */}
      {lightbox && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center" style={{ background: "rgba(0,0,0,0.9)" }} onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="" className="max-h-[90vh] max-w-[90vw] object-contain" />
          <button className="absolute top-6 right-6 text-white text-3xl" onClick={() => setLightbox(null)}>✕</button>
        </div>
      )}

      {/* ── REVIEWS ─────────────────────────────────────────────────────────── */}
      <section className="py-24" style={{ background: "#0A0A0A" }}>
        <div className="w-full px-6 md:px-24">
          <div className="orange-line reveal-left" />
          <h2 className="font-display text-4xl md:text-6xl text-white leading-none reveal-left delay-100">WHAT OUR</h2>
          <h2 className="font-display text-4xl md:text-6xl leading-none reveal-left delay-200 mb-12" style={{ color: "#F97316" }}>CLIENTS SAY</h2>
          <div className="relative p-10 md:p-16 reveal" style={{ background: "#111", border: "1px solid #222" }}>
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => <StarIcon key={i} filled />)}
            </div>
            <p className="text-white text-xl md:text-2xl font-light leading-relaxed mb-8">"{REVIEWS[reviewIndex].text}"</p>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-display text-lg tracking-wide" style={{ color: "#F97316" }}>{REVIEWS[reviewIndex].author}</div>
                <div className="text-sm" style={{ color: "#A3A3A3" }}>{REVIEWS[reviewIndex].location}</div>
              </div>
              <div className="flex gap-3">
                <button onClick={prevReview} className="w-12 h-12 flex items-center justify-center text-white transition-colors" style={{ border: "1px solid #333" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#F97316"; e.currentTarget.style.color = "#F97316"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#333"; e.currentTarget.style.color = "#fff"; }}
                >
                  <ChevronLeftIcon />
                </button>
                <button onClick={nextReview} className="w-12 h-12 flex items-center justify-center text-white transition-colors" style={{ border: "1px solid #333" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#F97316"; e.currentTarget.style.color = "#F97316"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#333"; e.currentTarget.style.color = "#fff"; }}
                >
                  <ChevronRightIcon />
                </button>
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              {REVIEWS.map((_, i) => (
                <button key={i} onClick={() => setReviewIndex(i)} className="w-2 h-2 rounded-full transition-colors"
                  style={{ background: i === reviewIndex ? "#F97316" : "#333" }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ───────────────────────────────────────────────────────── */}
      <section className="py-12" style={{ background: "#F97316" }}>
        <div className="w-full px-6 md:px-24 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => <StarFillBlack key={i} />)}
            </div>
            <div>
              <div className="font-display text-2xl text-black tracking-wide">5-Star Service</div>
              <div className="text-sm" style={{ color: "rgba(0,0,0,0.7)" }}>Hundreds of happy customers across WA</div>
            </div>
          </div>
          <div className="text-center">
            <div className="font-display text-3xl text-black tracking-wide">AVAILABLE 7AM–12AM</div>
            <div className="text-sm" style={{ color: "rgba(0,0,0,0.7)" }}>Every single day of the week</div>
          </div>
          <a href="tel:+12063131604" className="flex items-center gap-2 font-display text-xl text-black px-8 py-3 tracking-wider transition-colors"
            style={{ border: "2px solid #000" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#000"; e.currentTarget.style.color = "#F97316"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#000"; }}
          >
            <PhoneIcon size={18} /> +1 (206) 313-1604
          </a>
        </div>
      </section>

      {/* ── QUOTE FORM ──────────────────────────────────────────────────────── */}
      <section id="quote" className="py-24" style={{ background: "#111" }}>
        <div className="w-full px-6 md:px-24">
          <div className="orange-line reveal-left" />
          <h2 className="font-display text-4xl md:text-6xl text-white leading-none reveal-left delay-100">GET A FREE</h2>
          <h2 className="font-display text-4xl md:text-6xl leading-none reveal-left delay-200 mb-12" style={{ color: "#F97316" }}>QUOTE</h2>
          {formSent ? (
            <div className="p-10 reveal" style={{ background: "#0A0A0A", border: "1px solid #F97316" }}>
              <div className="font-display text-3xl text-white mb-2">Message Sent!</div>
              <p style={{ color: "#A3A3A3" }}>We'll get back to you shortly. You can also call us directly at <a href="tel:+12063131604" style={{ color: "#F97316" }}>+1 (206) 313-1604</a></p>
              <button className="mt-6 px-6 py-3 font-display text-black tracking-wider" style={{ background: "#F97316" }} onClick={() => setFormSent(false)}>Submit Another</button>
            </div>
          ) : (
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4 reveal" onSubmit={handleFormSubmit}>
              {[
                { label: "Full Name", key: "name", type: "text", placeholder: "John Smith", required: true },
                { label: "Phone Number", key: "phone", type: "tel", placeholder: "+1 (206) 000-0000", required: true },
                { label: "Email Address", key: "email", type: "email", placeholder: "you@email.com", required: false },
                { label: "Moving Date", key: "date", type: "date", placeholder: "", required: false },
                { label: "Moving From (City)", key: "from", type: "text", placeholder: "Seattle, WA", required: true },
                { label: "Moving To (City)", key: "to", type: "text", placeholder: "Tacoma, WA", required: true },
              ].map(({ label, key, type, placeholder, required }) => (
                <div key={key}>
                  <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: "#A3A3A3" }}>{label}</label>
                  <input
                    type={type} placeholder={placeholder} required={required}
                    className="w-full px-4 py-3 text-white transition-colors"
                    style={{ background: "#0A0A0A", border: "1px solid #333", outline: "none" }}
                    value={(formData as Record<string, string>)[key]}
                    onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#F97316")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "#333")}
                  />
                </div>
              ))}
              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: "#A3A3A3" }}>Type of Move</label>
                <select className="w-full px-4 py-3 text-white transition-colors"
                  style={{ background: "#0A0A0A", border: "1px solid #333", outline: "none" }}
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#F97316")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#333")}
                >
                  <option value="">Select type...</option>
                  <option value="delivery">Delivery</option>
                  <option value="moving">Moving (House / Apartment / Office)</option>
                  <option value="heavy-lifting">Heavy Lifting</option>
                  <option value="haul-away">Haul Away</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: "#A3A3A3" }}>Additional Details</label>
                <textarea rows={4} placeholder="Tell us more about your move..."
                  className="w-full px-4 py-3 text-white transition-colors resize-none"
                  style={{ background: "#0A0A0A", border: "1px solid #333", outline: "none" }}
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#F97316")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#333")}
                />
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="w-full font-display text-2xl text-black py-4 tracking-wider transition-colors"
                  style={{ background: "#F97316" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#EA6A00")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#F97316")}
                >
                  Request My Free Quote
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* ── CONTACT ─────────────────────────────────────────────────────────── */}
      <section id="contact" className="py-24" style={{ background: "#0A0A0A" }}>
        <div className="w-full px-6 md:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="orange-line reveal-left" />
              <h2 className="font-display text-4xl md:text-6xl text-white leading-none reveal-left delay-100">GET IN</h2>
              <h2 className="font-display text-4xl md:text-6xl leading-none reveal-left delay-200" style={{ color: "#F97316" }}>TOUCH</h2>
              <p className="mt-6 text-base leading-relaxed max-w-md reveal delay-300" style={{ color: "#A3A3A3" }}>
                Call us or stop by. We're available every day to make your move as smooth as possible.
              </p>
              <div className="mt-8 relative overflow-hidden h-48 reveal delay-400">
                <img alt="TAP MOVERS truck" className="w-full h-full object-cover" src="/truck-rear.jpg" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(10,10,10,0.4), transparent)" }} />
              </div>
            </div>
            <div className="flex flex-col gap-px" style={{ background: "#222" }}>
              {[
                {
                  Icon: PhoneIcon, label: "PHONE", delay: "delay-100",
                  content: <a href="tel:+12063131604" className="font-display text-2xl text-white tracking-wide transition-colors hover:text-orange-500">+1 (206) 313-1604</a>,
                  sub: "Call us anytime",
                },
                {
                  Icon: MailIcon, label: "EMAIL", delay: "delay-200",
                  content: <a href="mailto:tapmoversseattle@gmail.com" className="font-display text-xl text-white tracking-wide transition-colors hover:text-orange-500">tapmoversseattle@gmail.com</a>,
                  sub: "We'll get back to you fast",
                },
                {
                  Icon: MapPinIcon, label: "ADDRESS", delay: "delay-300",
                  content: (
                    <div>
                      <span className="font-display text-xl text-white tracking-wide">27606 Pacific Hwy S, Federal Way, WA 98003</span>
                      <div className="flex gap-4 mt-2">
                        <a href="https://www.google.com/maps/search/?api=1&query=27606+Pacific+Hwy+S,+Federal+Way,+WA+98003" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest transition-colors" style={{ color: "#F97316" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#F97316")}
                        >
                          Google Maps →
                        </a>
                        <a href="https://maps.apple.com/?address=27606+Pacific+Hwy+S,+Federal+Way,+WA+98003" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest transition-colors" style={{ color: "#F97316" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#F97316")}
                        >
                          Apple Maps →
                        </a>
                      </div>
                    </div>
                  ),
                  sub: "Our base of operations",
                },
                {
                  Icon: ClockIcon, label: "HOURS", delay: "delay-400",
                  content: <span className="font-display text-2xl text-white tracking-wide">7AM – 12AM</span>,
                  sub: "Monday through Sunday",
                },
                {
                  Icon: FacebookIcon, label: "FACEBOOK", delay: "delay-500",
                  content: <a href="https://www.facebook.com/share/1D1AfY23Ax/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="font-display text-xl text-white tracking-wide transition-colors hover:text-orange-500">TAP MOVERS</a>,
                  sub: "Follow us on Facebook",
                },
              ].map(({ Icon, label, delay, content, sub }) => (
                <div key={label} className={`p-8 flex items-start gap-6 transition-colors reveal ${delay}`} style={{ background: "#111" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#1A1A1A")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#111")}
                >
                  <div className="w-12 h-12 flex items-center justify-center flex-shrink-0" style={{ background: "rgba(249,115,22,0.1)" }}>
                    <span style={{ color: "#F97316" }}><Icon /></span>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "#A3A3A3" }}>{label}</div>
                    {content}
                    <div className="text-sm mt-1" style={{ color: "#A3A3A3" }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer style={{ background: "#111", borderTop: "1px solid #222" }} className="py-10">
        <div className="w-full px-6 md:px-24 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <img alt="TAP MOVERS" className="h-16 w-auto object-contain" src="/logo.png" />
            <p className="text-sm mt-1" style={{ color: "#A3A3A3" }}>Professional moving & transportation · Federal Way, WA</p>
          </div>
          <div className="text-sm text-center md:text-right flex flex-col gap-1" style={{ color: "#A3A3A3" }}>
            <p>© 2026 TAP MOVERS. All rights reserved.</p>
            <a href="tel:+12063131604" className="hover:underline" style={{ color: "#F97316" }}>+1 (206) 313-1604</a>
            <a href="mailto:tapmoversseattle@gmail.com" className="hover:underline" style={{ color: "#F97316" }}>tapmoversseattle@gmail.com</a>
            <a href="https://www.facebook.com/share/1D1AfY23Ax/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: "#F97316" }}>Facebook: TAP MOVERS</a>
          </div>
        </div>
      </footer>

      <RunableBadge />
    </div>
  );
}
