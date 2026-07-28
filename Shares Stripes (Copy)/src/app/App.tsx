import { useState } from "react";
import {
  Home, Users, MessageCircle, BarChart2, User,
  Bell, Plus, MapPin, Calendar, Globe,
  Coffee, CheckCircle, ArrowLeft, Send,
  MoreVertical, Edit3, Settings, Target,
  Lightbulb, Activity, Search, Clock, UserPlus,
  Shield, Eye, X, Heart, Camera, Sparkles,
  ChevronRight, Lock,
} from "lucide-react";
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from "recharts";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

import ellisPhoto from "@/imports/Ellis_Wadsworth.jpg";
import emilyPhoto from "@/imports/Emily_Grayston.jpg";
import joshuaPhoto from "@/imports/Joshua_Hobbs_1.jpg";
import luiseachPhoto from "@/imports/Luiseach_Divers.jpg";
import kimiPhoto from "@/imports/Kimi_Bagga.jpg";

type Screen = "login" | "signup" | "home" | "network" | "messages" | "insights" | "goals" | "profile";

// ─── DATA ──────────────────────────────────────────────────────────────────────

const CURRENT_USER = {
  name: "Ellis Wadsworth",
  role: "Senior Associate",
  department: "Investment Banking",
  office: "London",
  photo: ellisPhoto as string,
  tenure: "2 yrs 4 mo",
  connections: 47,
  events: 8,
  streak: "14d",
};

const EMPLOYEES = [
  {
    id: 1,
    name: "Emily Grayston",
    role: "People Business Partner",
    department: "People & Organisation",
    office: "London",
    photo: emilyPhoto as string,
    interests: ["Wellbeing", "Leadership", "Yoga", "Travel"],
    languages: ["English", "French"],
    origin: "United Kingdom",
    mutual: 4,
    tenure: "3 years",
    reason: "Shared passion for employee wellbeing and inclusive workplace culture",
  },
  {
    id: 2,
    name: "Joshua Hobbs",
    role: "Operations Manager",
    department: "Operations",
    office: "London",
    photo: joshuaPhoto as string,
    interests: ["Process Improvement", "Cycling", "Photography", "Fintech"],
    languages: ["English", "German"],
    origin: "United Kingdom",
    mutual: 2,
    tenure: "4 years",
    reason: "Both focused on operational efficiency and cross-team process innovation",
  },
  {
    id: 3,
    name: "Kimi Bagga",
    role: "Special Projects Lead",
    department: "Special Projects",
    office: "London",
    photo: kimiPhoto as string,
    interests: ["Strategy", "Innovation", "Running", "Social Impact"],
    languages: ["English", "Punjabi", "Hindi"],
    origin: "United Kingdom",
    mutual: 3,
    tenure: "2 years",
    reason: "Aligned interest in strategic initiatives and community impact programmes",
  },
  {
    id: 4,
    name: "Luiseach Divers",
    role: "Finance Business Partner",
    department: "Finance",
    office: "London",
    photo: luiseachPhoto as string,
    interests: ["Financial Modelling", "Music", "Running", "Sustainability"],
    languages: ["English", "Irish"],
    origin: "Ireland",
    mutual: 1,
    tenure: "1 year 6 months",
    reason: "Cross-functional opportunity to collaborate on financial planning projects",
  },
];

const EVENTS = [
  {
    id: 1, title: "5K Run Club", category: "fitness", emoji: "🏃",
    description: "Weekly 5K with fellow Investec runners. All paces welcome!",
    date: "Tomorrow", time: "7:00 AM", location: "Battersea Park, London",
    attendees: 12, maxAttendees: 20, organizer: "Kimi Bagga",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&h=220&fit=crop&auto=format",
    color: "#00A6A6",
  },
  {
    id: 2, title: "Chelsea vs Arsenal Watch Party", category: "sports", emoji: "⚽",
    description: "Big match! Join us at The Banker for drinks and live football.",
    date: "Saturday", time: "3:00 PM", location: "The Banker, Canary Wharf",
    attendees: 28, maxAttendees: 40, organizer: "Joshua Hobbs",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500&h=220&fit=crop&auto=format",
    color: "#1A56B0",
  },
  {
    id: 3, title: "Hamilton — West End Night", category: "culture", emoji: "🎭",
    description: "Group booking for Hamilton at the Victoria Palace Theatre.",
    date: "Fri 2 Aug", time: "7:30 PM", location: "Victoria Palace Theatre",
    attendees: 16, maxAttendees: 18, organizer: "Emily Grayston",
    image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=500&h=220&fit=crop&auto=format",
    color: "#7C3AED",
  },
  {
    id: 4, title: "After-Work Drinks", category: "social", emoji: "🥂",
    description: "Fintech Circle monthly social. New joiners especially welcome!",
    date: "Thursday", time: "6:00 PM", location: "Sky Garden, London",
    attendees: 34, maxAttendees: 50, organizer: "Luiseach Divers",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc548f?w=500&h=220&fit=crop&auto=format",
    color: "#D97706",
  },
  {
    id: 5, title: "Investment Insights Breakfast", category: "professional", emoji: "☕",
    description: "Cross-team discussion on emerging market trends over breakfast.",
    date: "Tue 30 Jul", time: "8:00 AM", location: "Investec HQ, Canary Wharf",
    attendees: 22, maxAttendees: 30, organizer: "Emily Grayston",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&h=220&fit=crop&auto=format",
    color: "#0A5C8A",
  },
];

const CHATS = [
  {
    id: 1, name: "Emily Grayston", type: "direct" as const,
    lastMessage: "Looking forward to the run club tomorrow!",
    time: "9:41 AM", unread: 2,
    photo: emilyPhoto as string,
  },
  {
    id: 2, name: "London Fintech Circle", type: "group" as const,
    lastMessage: "Joshua: Anyone keen on the hackathon next month?",
    time: "Yesterday", unread: 5, photo: null,
  },
  {
    id: 3, name: "Joshua Hobbs", type: "direct" as const,
    lastMessage: "Great meeting! Let's sync again next week.",
    time: "Yesterday", unread: 0,
    photo: joshuaPhoto as string,
  },
  {
    id: 4, name: "Run Club", type: "group" as const,
    lastMessage: "Kimi: Starting at the main gate — see you there!",
    time: "Mon", unread: 0, photo: null,
  },
  {
    id: 5, name: "Kimi Bagga", type: "direct" as const,
    lastMessage: "The strategy session slides are ready!",
    time: "Mon", unread: 0,
    photo: kimiPhoto as string,
  },
];

const NET_STATS = [
  { month: "Feb", connections: 3 },
  { month: "Mar", connections: 7 },
  { month: "Apr", connections: 5 },
  { month: "May", connections: 11 },
  { month: "Jun", connections: 8 },
  { month: "Jul", connections: 12 },
];

const GOALS_DATA = [
  {
    id: 1, title: "Cross-Department Connections",
    description: "Connect with 5 people from different departments",
    progress: 3, total: 5, category: "professional", deadline: "31 Jul 2026",
    milestones: ["People & Organisation", "Operations", "Special Projects"], iconKey: "users",
  },
  {
    id: 2, title: "Event Participation",
    description: "Attend 2 networking events this month",
    progress: 1, total: 2, category: "social", deadline: "31 Jul 2026",
    milestones: ["Investment Insights Breakfast"], iconKey: "calendar",
  },
  {
    id: 3, title: "Leadership Coffee Chat",
    description: "Schedule a 1:1 with a senior leader",
    progress: 0, total: 1, category: "professional", deadline: "15 Aug 2026",
    milestones: [], iconKey: "coffee",
  },
  {
    id: 4, title: "Global Office Connections",
    description: "Build relationships across 3 Investec offices",
    progress: 2, total: 3, category: "professional", deadline: "30 Aug 2026",
    milestones: ["London", "Dublin"], iconKey: "globe",
  },
];

const INTERESTS_POOL = [
  "Machine Learning", "Running", "Jazz", "Photography", "Football",
  "Theatre", "Yoga", "Cooking", "Social Impact", "Fintech", "Travel", "Music",
  "Surfing", "Financial Inclusion", "Reading", "Cycling",
];

const LANGUAGES_POOL = [
  "English", "French", "Mandarin", "Zulu", "Hindi",
  "Afrikaans", "Igbo", "Wolof", "Portuguese", "Arabic",
];

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────

let _logoCount = 0;
function ZebraLogo({ size = 40 }: { size?: number }) {
  const [uid] = useState(() => `zc-${++_logoCount}`);
  const rx = Math.round(size * 0.28);
  const scale = size / 40;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx={rx / scale} fill="#00A6A6" />
      <defs>
        <clipPath id={uid}>
          <rect width="40" height="40" rx={rx / scale} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid})`} opacity="0.28">
        {[-8, 2, 12, 22, 32, 42].map((x, i) => (
          <line key={i} x1={x} y1="0" x2={x - 26} y2="50" stroke="white" strokeWidth="5.5" />
        ))}
      </g>
      <text
        x="20" y="21" textAnchor="middle" dominantBaseline="middle"
        fill="white" fontSize="17" fontWeight="800" fontFamily="system-ui, sans-serif"
      >
        S
      </text>
    </svg>
  );
}

function Avatar({
  name, photo, size = 40, className = "",
}: {
  name: string; photo?: string | null; size?: number; className?: string;
}) {
  const palette = ["#00A6A6", "#1A56B0", "#7C3AED", "#D97706", "#0EA5E9", "#10B981", "#F43F5E"];
  const bg = palette[name.charCodeAt(0) % palette.length];
  const initials = name.split(" ").map(n => n[0]).slice(0, 2).join("");
  const sz = { width: size, height: size, minWidth: size, minHeight: size };
  if (photo) {
    return (
      <ImageWithFallback
        src={photo} alt={name}
        className={`rounded-full object-cover flex-shrink-0 ${className}`}
        style={{ ...sz, objectPosition: "center top" }}
      />
    );
  }
  return (
    <div
      className={`rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 ${className}`}
      style={{ ...sz, backgroundColor: bg, fontSize: size * 0.37 }}
    >
      {initials}
    </div>
  );
}

function StatusBar() {
  return (
    <div className="relative flex justify-between items-center px-7 text-white" style={{ paddingTop: 14, paddingBottom: 6, zIndex: 5 }}>
      <span style={{ fontSize: 13, fontWeight: 700 }}>9:41</span>
      <div className="flex items-center gap-1.5">
        <div className="flex items-end gap-[2px]">
          {[8, 11, 14, 17].map((h, i) => (
            <div key={i} className="w-[3px] rounded-sm bg-white" style={{ height: h, opacity: i < 3 ? 1 : 0.3 }} />
          ))}
        </div>
        <svg width="15" height="12" viewBox="0 0 15 12" fill="none">
          <circle cx="7.5" cy="10.5" r="1.2" fill="white" />
          <path d="M4.5 7.8C5.4 6.9 6.4 6.2 7.5 6.2C8.6 6.2 9.6 6.9 10.5 7.8" stroke="white" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          <path d="M1.8 4.8C3.4 3.1 5.3 2 7.5 2C9.7 2 11.6 3.1 13.2 4.8" stroke="white" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.45" />
        </svg>
        <div className="flex items-center">
          <div className="flex items-center border border-white/60 rounded-[2.5px] px-[2px]" style={{ width: 23, height: 12 }}>
            <div className="h-[7px] rounded-[1px] bg-white" style={{ width: "74%" }} />
          </div>
          <div className="rounded-r-sm bg-white/40" style={{ width: 2, height: 5, marginLeft: 1 }} />
        </div>
      </div>
    </div>
  );
}

const NAV_TABS: { id: Screen; Icon: React.ComponentType<{ size?: number; className?: string }>; label: string }[] = [
  { id: "home", Icon: Home, label: "Home" },
  { id: "network", Icon: Users, label: "Network" },
  { id: "messages", Icon: MessageCircle, label: "Messages" },
  { id: "insights", Icon: BarChart2, label: "Insights" },
  { id: "profile", Icon: User, label: "Profile" },
];

function BottomNav({ current, navigate }: { current: Screen; navigate: (s: Screen) => void }) {
  return (
    <div
      className="flex items-center justify-around px-1 pt-2 pb-1"
      style={{ backgroundColor: "#060D1B", borderTop: "1px solid rgba(255,255,255,0.07)" }}
    >
      {NAV_TABS.map(({ id, Icon, label }) => {
        const active = current === id;
        return (
          <button key={id} onClick={() => navigate(id)} className="relative flex flex-col items-center gap-[3px] px-3 py-0.5">
            <div className={`p-1.5 rounded-xl transition-all ${active ? "bg-[#00A6A6]/20" : ""}`}>
              <Icon size={21} className={`transition-colors ${active ? "text-[#00A6A6]" : "text-white/30"}`} />
            </div>
            {id === "messages" && !active && (
              <div className="absolute top-1 right-2 w-2 h-2 bg-[#00A6A6] rounded-full border border-[#060D1B]" />
            )}
            <span className={`text-[10px] font-semibold ${active ? "text-[#00A6A6]" : "text-white/30"}`}>
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ─── LOGIN SCREEN ─────────────────────────────────────────────────────────────

function LoginScreen({ onLogin, onSignup }: { onLogin: () => void; onSignup: () => void }) {
  const [tab, setTab] = useState<"sso" | "email">("sso");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  return (
    <div className="h-full flex flex-col overflow-y-auto" style={{ backgroundColor: "#070F1D", scrollbarWidth: "none" }}>
      {/* Hero */}
      <div className="relative flex flex-col items-center justify-center pt-14 pb-10 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: "repeating-linear-gradient(-45deg, white 0, white 2.5px, transparent 2.5px, transparent 28px)",
        }} />
        <div className="absolute bottom-0 left-0 right-0 h-24" style={{
          background: "linear-gradient(to top, #070F1D, transparent)",
        }} />
        <div className="relative z-10 flex flex-col items-center gap-5">
          <ZebraLogo size={80} />
          <div className="text-center">
            <h1 className="text-white font-bold" style={{ fontSize: 32, fontFamily: "'Instrument Serif', serif", letterSpacing: -0.5 }}>
              Shared Stripes
            </h1>
            <div className="flex items-center justify-center gap-2 mt-1.5">
              <div className="h-px w-10 bg-[#00A6A6]/50" />
              <span className="text-[#00A6A6] font-bold tracking-[3px] uppercase" style={{ fontSize: 10 }}>by Investec</span>
              <div className="h-px w-10 bg-[#00A6A6]/50" />
            </div>
            <p className="text-white/40 text-sm mt-3 leading-relaxed">
              Where connections create culture
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 px-6 pb-8">
        <div className="flex p-1 rounded-2xl mb-6" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
          {(["sso", "email"] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${tab === t ? "bg-[#00A6A6] text-white" : "text-white/35"}`}
            >
              {t === "sso" ? "Investec SSO" : "Email Login"}
            </button>
          ))}
        </div>

        {tab === "sso" ? (
          <div className="flex flex-col gap-4">
            <button
              onClick={onLogin}
              className="w-full py-4 rounded-2xl text-white font-bold text-base flex items-center justify-center gap-3"
              style={{ background: "#00A6A6", boxShadow: "0 8px 32px rgba(0,166,166,0.25)" }}
            >
              <Shield size={20} />
              Sign in with Investec SSO
            </button>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-white/8" />
              <span className="text-white/20 text-xs">Secured by Investec Identity</span>
              <div className="flex-1 h-px bg-white/8" />
            </div>
            <div className="flex items-start gap-2 bg-white/[0.03] border border-white/5 rounded-2xl p-3">
              <Lock size={13} className="text-white/25 mt-0.5 flex-shrink-0" />
              <p className="text-white/25 text-[11px] leading-relaxed">
                Your session uses enterprise-grade encryption. All activity is logged per Investec security policy.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div>
              <label className="text-white/50 text-[11px] font-bold uppercase tracking-widest mb-2 block">Work Email</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="ellis.wadsworth@investec.co.uk"
                className="w-full rounded-2xl px-4 py-3.5 text-white text-sm placeholder:text-white/20 outline-none transition-all"
                style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              />
            </div>
            <div>
              <label className="text-white/50 text-[11px] font-bold uppercase tracking-widest mb-2 block">Password</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="w-full rounded-2xl px-4 py-3.5 text-white text-sm placeholder:text-white/20 outline-none pr-12"
                  style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                />
                <button onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/25">
                  <Eye size={16} />
                </button>
              </div>
            </div>
            <button className="text-right text-[#00A6A6] text-xs font-semibold">Forgot password?</button>
            <button
              onClick={onLogin}
              className="w-full py-4 rounded-2xl text-white font-bold text-base mt-1"
              style={{ background: "#00A6A6", boxShadow: "0 8px 24px rgba(0,166,166,0.22)" }}
            >
              Sign In
            </button>
          </div>
        )}

        <div className="mt-8 text-center">
          <span className="text-white/30 text-sm">New to Shared Stripes? </span>
          <button onClick={onSignup} className="text-[#00A6A6] text-sm font-bold">Join now</button>
        </div>
      </div>
    </div>
  );
}

// ─── SIGNUP SCREEN ────────────────────────────────────────────────────────────

function SignupScreen({ onBack, onComplete }: { onBack: () => void; onComplete: () => void }) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [dept, setDept] = useState("Investment Banking");
  const [office, setOffice] = useState("London");
  const [interests, setInterests] = useState<string[]>([]);
  const [langs, setLangs] = useState<string[]>(["English"]);

  const toggleInterest = (i: string) =>
    setInterests(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  const toggleLang = (l: string) =>
    setLangs(prev => prev.includes(l) ? prev.filter(x => x !== l) : [...prev, l]);

  const depts = ["Investment Banking", "Private Banking", "Technology", "Risk Management", "Compliance", "Operations", "HR"];
  const offices = ["London", "Johannesburg", "Cape Town", "Hong Kong", "New York", "Dublin"];

  return (
    <div className="h-full flex flex-col overflow-y-auto" style={{ backgroundColor: "#070F1D", scrollbarWidth: "none" }}>
      <div className="flex items-center gap-3 px-5 pt-3 pb-4">
        <button onClick={step === 1 ? onBack : () => setStep(step - 1)} className="w-8 h-8 flex items-center justify-center">
          <ArrowLeft size={20} className="text-white" />
        </button>
        <div className="flex-1">
          <div className="flex gap-1.5">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-1 rounded-full flex-1 transition-all" style={{ backgroundColor: i <= step ? "#00A6A6" : "rgba(255,255,255,0.1)" }} />
            ))}
          </div>
          <div className="text-white/35 text-xs mt-1">Step {step} of 3</div>
        </div>
      </div>

      <div className="flex-1 px-5 pb-8 flex flex-col gap-5">
        {step === 1 && (
          <>
            <div>
              <h2 className="text-white font-bold" style={{ fontSize: 24, fontFamily: "'Instrument Serif', serif" }}>Create your profile</h2>
              <p className="text-white/40 text-sm mt-1">Tell us about yourself at Investec</p>
            </div>
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-white/45 text-[11px] font-bold uppercase tracking-widest mb-2 block">Full Name</label>
                <input
                  value={name} onChange={e => setName(e.target.value)} placeholder="Ellis Wadsworth"
                  className="w-full rounded-2xl px-4 py-3.5 text-white text-sm placeholder:text-white/20 outline-none"
                  style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                />
              </div>
              <div>
                <label className="text-white/45 text-[11px] font-bold uppercase tracking-widest mb-2 block">Department</label>
                <div className="flex flex-wrap gap-2">
                  {depts.map(d => (
                    <button
                      key={d} onClick={() => setDept(d)}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all"
                      style={{
                        backgroundColor: dept === d ? "rgba(0,166,166,0.15)" : "rgba(255,255,255,0.04)",
                        borderColor: dept === d ? "rgba(0,166,166,0.5)" : "rgba(255,255,255,0.08)",
                        color: dept === d ? "#00A6A6" : "rgba(255,255,255,0.45)",
                      }}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-white/45 text-[11px] font-bold uppercase tracking-widest mb-2 block">Office</label>
                <div className="flex flex-wrap gap-2">
                  {offices.map(o => (
                    <button
                      key={o} onClick={() => setOffice(o)}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all"
                      style={{
                        backgroundColor: office === o ? "rgba(0,166,166,0.15)" : "rgba(255,255,255,0.04)",
                        borderColor: office === o ? "rgba(0,166,166,0.5)" : "rgba(255,255,255,0.08)",
                        color: office === o ? "#00A6A6" : "rgba(255,255,255,0.45)",
                      }}
                    >
                      {o}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button onClick={() => setStep(2)} className="w-full py-4 rounded-2xl text-white font-bold text-base mt-auto" style={{ background: "#00A6A6" }}>
              Next: Your Interests
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <h2 className="text-white font-bold" style={{ fontSize: 24, fontFamily: "'Instrument Serif', serif" }}>Your interests</h2>
              <p className="text-white/40 text-sm mt-1">Select all that resonate with you</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {INTERESTS_POOL.map(i => (
                <button
                  key={i} onClick={() => toggleInterest(i)}
                  className="px-3 py-2 rounded-xl text-xs font-semibold border transition-all"
                  style={{
                    backgroundColor: interests.includes(i) ? "rgba(0,166,166,0.18)" : "rgba(255,255,255,0.04)",
                    borderColor: interests.includes(i) ? "rgba(0,166,166,0.55)" : "rgba(255,255,255,0.08)",
                    color: interests.includes(i) ? "#00A6A6" : "rgba(255,255,255,0.5)",
                  }}
                >
                  {interests.includes(i) && <span className="mr-1">✓</span>}{i}
                </button>
              ))}
            </div>
            <button onClick={() => setStep(3)} className="w-full py-4 rounded-2xl text-white font-bold text-base mt-auto" style={{ background: "#00A6A6" }}>
              Next: Languages
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <h2 className="text-white font-bold" style={{ fontSize: 24, fontFamily: "'Instrument Serif', serif" }}>Languages you speak</h2>
              <p className="text-white/40 text-sm mt-1">Connections speak your language — literally</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES_POOL.map(l => (
                <button
                  key={l} onClick={() => toggleLang(l)}
                  className="px-3 py-2 rounded-xl text-xs font-semibold border transition-all"
                  style={{
                    backgroundColor: langs.includes(l) ? "rgba(0,166,166,0.18)" : "rgba(255,255,255,0.04)",
                    borderColor: langs.includes(l) ? "rgba(0,166,166,0.55)" : "rgba(255,255,255,0.08)",
                    color: langs.includes(l) ? "#00A6A6" : "rgba(255,255,255,0.5)",
                  }}
                >
                  {langs.includes(l) && <span className="mr-1">✓</span>}{l}
                </button>
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-3">
              <div className="bg-[#00A6A6]/10 border border-[#00A6A6]/20 rounded-2xl p-4 flex items-start gap-3">
                <Sparkles size={14} className="text-[#00A6A6] mt-0.5 flex-shrink-0" />
                <p className="text-[#00A6A6]/80 text-xs leading-relaxed">
                  Our matching engine will use this to recommend meaningful connections across Investec offices worldwide.
                </p>
              </div>
              <button
                onClick={onComplete}
                className="w-full py-4 rounded-2xl text-white font-bold text-base"
                style={{ background: "#00A6A6", boxShadow: "0 8px 24px rgba(0,166,166,0.25)" }}
              >
                Complete Setup
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── RECOMMENDATION CARD (redesigned — no internal scrolling) ─────────────────

function RecommendationCard({
  employee, isConnected, onConnect,
}: {
  employee: typeof EMPLOYEES[0]; isConnected: boolean; onConnect: () => void;
}) {
  return (
    <div
      className="rounded-3xl p-4"
      style={{ backgroundColor: "#0D1E35", border: "1px solid rgba(255,255,255,0.06)" }}
    >
      {/* Top row: avatar + name/role + connect button */}
      <div className="flex items-center gap-3">
        <Avatar name={employee.name} photo={employee.photo} size={52} />
        <div className="flex-1 min-w-0">
          <div className="text-white font-bold text-sm leading-tight">{employee.name}</div>
          <div className="text-white/45 text-xs mt-0.5 leading-snug">{employee.role}</div>
          <div className="flex items-center gap-1.5 mt-1">
            <span
              className="px-2 py-0.5 rounded-full font-semibold"
              style={{ fontSize: 10, backgroundColor: "rgba(0,166,166,0.12)", color: "#00A6A6" }}
            >
              {employee.department}
            </span>
            <span className="text-white/25" style={{ fontSize: 10 }}>·</span>
            <MapPin size={9} className="text-white/30" />
            <span className="text-white/35 font-medium" style={{ fontSize: 10 }}>{employee.office}</span>
          </div>
        </div>
        <button
          onClick={onConnect}
          className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl font-bold transition-all"
          style={{
            fontSize: 11,
            backgroundColor: isConnected ? "rgba(0,166,166,0.12)" : "#00A6A6",
            color: isConnected ? "#00A6A6" : "white",
            border: isConnected ? "1px solid rgba(0,166,166,0.3)" : "none",
            boxShadow: isConnected ? "none" : "0 4px 12px rgba(0,166,166,0.25)",
          }}
        >
          <UserPlus size={11} />
          {isConnected ? "Connected" : "Connect"}
        </button>
      </div>

      {/* Reason */}
      <div
        className="flex items-start gap-2 rounded-xl px-3 py-2.5 mt-3"
        style={{ backgroundColor: "rgba(0,166,166,0.07)", border: "1px solid rgba(0,166,166,0.15)" }}
      >
        <Sparkles size={11} className="text-[#00A6A6] mt-0.5 flex-shrink-0" />
        <p className="text-[#00A6A6]/80 leading-relaxed" style={{ fontSize: 11 }}>{employee.reason}</p>
      </div>

      {/* Bottom row: interests + mutual */}
      <div className="flex items-center justify-between mt-3">
        <div className="flex gap-1 flex-wrap flex-1 min-w-0 mr-2">
          {employee.interests.slice(0, 3).map(i => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-full text-white/50"
              style={{ fontSize: 10, backgroundColor: "rgba(255,255,255,0.05)" }}
            >
              {i}
            </span>
          ))}
        </div>
        <span className="text-white/25 flex-shrink-0" style={{ fontSize: 10 }}>
          {employee.mutual} mutual
        </span>
      </div>
    </div>
  );
}

// ─── HOME SCREEN ──────────────────────────────────────────────────────────────

function HomeScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [filter, setFilter] = useState("All");
  const [toggle, setToggle] = useState<"professional" | "social">("professional");
  const [connected, setConnected] = useState<Set<number>>(new Set([2]));

  const filters = ["All", "Finance", "Operations", "People & Org", "Special Projects"];
  const filtered = EMPLOYEES.filter(e => {
    if (filter === "All") return true;
    if (filter === "Finance") return e.department === "Finance";
    if (filter === "Operations") return e.department === "Operations";
    if (filter === "People & Org") return e.department === "People & Organisation";
    if (filter === "Special Projects") return e.department === "Special Projects";
    return true;
  });

  const toggleConnect = (id: number) =>
    setConnected(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <div className="h-full overflow-y-auto pb-4 flex flex-col gap-4" style={{ backgroundColor: "#070F1D", scrollbarWidth: "none" }}>
      {/* Header */}
      <div className="px-5 pt-3">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white/35 text-xs font-semibold">Monday, 28 July 2026</p>
            <h1 className="text-white font-bold mt-0.5" style={{ fontSize: 26, fontFamily: "'Instrument Serif', serif" }}>
              Good morning, Ellis
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}>
                <Bell size={18} className="text-white/55" />
              </button>
              <div className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#00A6A6] flex items-center justify-center border-2 border-[#070F1D]">
                <span className="text-white font-bold" style={{ fontSize: 8 }}>3</span>
              </div>
            </div>
            <Avatar name={CURRENT_USER.name} photo={CURRENT_USER.photo} size={40} />
          </div>
        </div>
        {/* Stats row */}
        <div className="flex gap-2.5 mt-3.5">
          {[
            { label: "Connections", value: "47" },
            { label: "This Month", value: "+12" },
            { label: "Events", value: "3" },
          ].map(s => (
            <div key={s.label} className="flex-1 rounded-2xl p-3 text-center" style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="font-bold text-[#00A6A6]" style={{ fontSize: 20 }}>{s.value}</div>
              <div className="text-white/35 mt-0.5" style={{ fontSize: 10 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations section */}
      <div className="px-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ backgroundColor: "rgba(0,166,166,0.2)" }}>
              <Sparkles size={11} className="text-[#00A6A6]" />
            </div>
            <span className="text-white font-bold text-sm">Recommended</span>
          </div>
          <div className="flex p-0.5 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
            {(["professional", "social"] as const).map(t => (
              <button
                key={t} onClick={() => setToggle(t)}
                className="px-2.5 py-1 rounded-full font-bold capitalize transition-all"
                style={{
                  fontSize: 10,
                  backgroundColor: toggle === t ? "#00A6A6" : "transparent",
                  color: toggle === t ? "white" : "rgba(255,255,255,0.3)",
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-3" style={{ scrollbarWidth: "none" }}>
          {filters.map(f => (
            <button
              key={f} onClick={() => setFilter(f)}
              className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border transition-all"
              style={{
                backgroundColor: filter === f ? "#00A6A6" : "transparent",
                borderColor: filter === f ? "#00A6A6" : "rgba(255,255,255,0.1)",
                color: filter === f ? "white" : "rgba(255,255,255,0.4)",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Vertical recommendation cards */}
        <div className="flex flex-col gap-3">
          {filtered.map(e => (
            <RecommendationCard
              key={e.id}
              employee={e}
              isConnected={connected.has(e.id)}
              onConnect={() => toggleConnect(e.id)}
            />
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="px-5">
        <h2 className="text-white font-bold text-sm mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: Calendar, label: "Browse Events", sub: "5 events this week", color: "#00A6A6", action: () => navigate("network") },
            { icon: Coffee, label: "Coffee Roulette", sub: "Match with someone new", color: "#D97706", action: () => {} },
            { icon: Target, label: "My Goals", sub: "2 goals in progress", color: "#7C3AED", action: () => navigate("goals") },
            { icon: Activity, label: "Insights", sub: "Your network growth", color: "#1A56B0", action: () => navigate("insights") },
          ].map(a => (
            <button
              key={a.label} onClick={a.action}
              className="text-left rounded-2xl p-4 transition-all"
              style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.05)" }}
            >
              <div className="w-9 h-9 rounded-xl mb-3 flex items-center justify-center" style={{ backgroundColor: `${a.color}22` }}>
                <a.icon size={18} style={{ color: a.color }} />
              </div>
              <div className="text-white font-bold text-sm">{a.label}</div>
              <div className="text-white/30 mt-0.5" style={{ fontSize: 11 }}>{a.sub}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── NETWORK SCREEN ───────────────────────────────────────────────────────────

function EventCard({
  event, featured, isJoined, onJoin,
}: {
  event: typeof EVENTS[0]; featured: boolean; isJoined: boolean; onJoin: () => void;
}) {
  const pct = Math.round((event.attendees / event.maxAttendees) * 100);
  if (featured) {
    return (
      <div className="rounded-3xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="relative" style={{ height: 160 }}>
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #070F1D 0%, rgba(0,0,0,0.4) 60%, transparent 100%)" }} />
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 rounded-full font-bold text-white uppercase" style={{ fontSize: 10, backgroundColor: "#00A6A6", letterSpacing: "0.05em" }}>
              {event.emoji} {event.category}
            </span>
          </div>
          <div className="absolute bottom-3 left-4 right-4">
            <h3 className="text-white font-bold" style={{ fontSize: 18 }}>{event.title}</h3>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1">
                <Calendar size={10} className="text-white/55" />
                <span className="text-white/55" style={{ fontSize: 11 }}>{event.date} · {event.time}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin size={10} className="text-white/55" />
                <span className="text-white/55" style={{ fontSize: 11 }}>{event.location}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between px-4 py-3" style={{ backgroundColor: "#0D1E35" }}>
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <div className="flex -space-x-1">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-5 h-5 rounded-full border-2 border-[#0D1E35]" style={{ backgroundColor: ["#00A6A6", "#7C3AED", "#D97706"][i], opacity: 0.7 }} />
                ))}
              </div>
              <span className="text-white/45" style={{ fontSize: 11 }}>{event.attendees} attending</span>
            </div>
            <div className="h-1.5 w-28 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
              <div className="h-full rounded-full bg-[#00A6A6]" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <button
            onClick={onJoin}
            className="px-4 py-2 rounded-xl font-bold transition-all"
            style={{
              fontSize: 12,
              backgroundColor: isJoined ? "rgba(255,255,255,0.07)" : "#00A6A6",
              color: isJoined ? "rgba(255,255,255,0.5)" : "white",
              boxShadow: isJoined ? "none" : "0 4px 16px rgba(0,166,166,0.3)",
            }}
          >
            {isJoined ? "Joined ✓" : "Join"}
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="rounded-2xl p-4" style={{ backgroundColor: "#0D1E35", border: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ backgroundColor: `${event.color}18` }}>
          {event.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-white font-bold text-sm">{event.title}</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-white/35" style={{ fontSize: 11 }}>{event.date} · {event.time}</span>
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin size={9} className="text-white/25" />
                <span className="text-white/25" style={{ fontSize: 10 }}>{event.location}</span>
              </div>
            </div>
            <button
              onClick={onJoin}
              className="flex-shrink-0 px-3 py-1.5 rounded-xl font-bold border transition-all"
              style={{
                fontSize: 11,
                backgroundColor: isJoined ? "transparent" : "rgba(0,166,166,0.12)",
                borderColor: isJoined ? "rgba(255,255,255,0.1)" : "rgba(0,166,166,0.35)",
                color: isJoined ? "rgba(255,255,255,0.3)" : "#00A6A6",
              }}
            >
              {isJoined ? "Joined" : "Join"}
            </button>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <div className="h-1 flex-1 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
              <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: "rgba(0,166,166,0.55)" }} />
            </div>
            <span className="text-white/25" style={{ fontSize: 10 }}>{event.attendees}/{event.maxAttendees}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function NetworkScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [category, setCategory] = useState("All");
  const [joined, setJoined] = useState<Set<number>>(new Set([2]));
  const cats = ["All", "Fitness", "Sports", "Culture", "Social", "Professional"];
  const filtered = EVENTS.filter(e => category === "All" || e.category === category.toLowerCase());
  const toggle = (id: number) => setJoined(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <div className="h-full overflow-y-auto pb-4 flex flex-col gap-4" style={{ backgroundColor: "#070F1D", scrollbarWidth: "none" }}>
      <div className="px-5 pt-3 flex items-center justify-between">
        <div>
          <h1 className="text-white font-bold" style={{ fontSize: 26, fontFamily: "'Instrument Serif', serif" }}>Network</h1>
          <p className="text-white/35 text-xs mt-0.5">Events & community activity</p>
        </div>
        <button
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: "#00A6A6", boxShadow: "0 4px 16px rgba(0,166,166,0.35)" }}
        >
          <Plus size={20} className="text-white" />
        </button>
      </div>

      <div
        className="mx-5 rounded-3xl p-4"
        style={{ background: "linear-gradient(135deg, rgba(0,166,166,0.15) 0%, rgba(10,35,66,0.7) 100%)", border: "1px solid rgba(0,166,166,0.2)" }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Activity size={14} className="text-[#00A6A6]" />
          <span className="text-white font-bold text-sm">Community This Week</span>
        </div>
        <div className="flex gap-5">
          {[{ v: "142", l: "connections made" }, { v: "5", l: "events live" }, { v: "89", l: "employees active" }].map(s => (
            <div key={s.l}>
              <div className="font-bold text-[#00A6A6]" style={{ fontSize: 22 }}>{s.v}</div>
              <div className="text-white/35" style={{ fontSize: 10 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2 px-5 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {cats.map(c => (
          <button
            key={c} onClick={() => setCategory(c)}
            className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border transition-all"
            style={{
              backgroundColor: category === c ? "#00A6A6" : "transparent",
              borderColor: category === c ? "#00A6A6" : "rgba(255,255,255,0.1)",
              color: category === c ? "white" : "rgba(255,255,255,0.4)",
            }}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="px-5 flex flex-col gap-3">
        {filtered.map((e, i) => (
          <EventCard key={e.id} event={e} featured={i === 0} isJoined={joined.has(e.id)} onJoin={() => toggle(e.id)} />
        ))}
      </div>
    </div>
  );
}

// ─── MESSAGES SCREEN ──────────────────────────────────────────────────────────

function ChatView({ chat, onBack }: { chat: typeof CHATS[0]; onBack: () => void }) {
  const [msg, setMsg] = useState("");
  const [showSched, setShowSched] = useState(false);
  const msgs = [
    { id: 1, from: "them", text: "Hey Ellis! Looking forward to the run club tomorrow.", time: "9:30 AM" },
    { id: 2, from: "me", text: "Same! Are we still meeting at the main gate?", time: "9:32 AM" },
    { id: 3, from: "them", text: "Yes, 7am sharp. Should be about 15 of us this week.", time: "9:35 AM" },
    { id: 4, from: "me", text: "Perfect. I will bring extra gels just in case.", time: "9:38 AM" },
    { id: 5, from: "them", text: "Looking forward to the run tomorrow!", time: "9:41 AM" },
  ];

  return (
    <div className="h-full flex flex-col" style={{ backgroundColor: "#070F1D" }}>
      <div className="flex items-center gap-3 px-4 pt-2 pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <button onClick={onBack} className="w-8 h-8 flex items-center justify-center">
          <ArrowLeft size={20} className="text-white" />
        </button>
        <Avatar name={chat.name} photo={chat.photo} size={36} />
        <div className="flex-1">
          <div className="text-white font-bold text-sm">{chat.name}</div>
          <div className="text-green-400 font-semibold" style={{ fontSize: 10 }}>Online</div>
        </div>
        <button onClick={() => setShowSched(!showSched)} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
          <Calendar size={15} className="text-white/55" />
        </button>
        <button className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
          <MoreVertical size={15} className="text-white/55" />
        </button>
      </div>

      {showSched && (
        <div className="mx-4 mt-3 rounded-2xl p-4" style={{ backgroundColor: "#0D1E35", border: "1px solid rgba(26,86,176,0.3)" }}>
          <div className="flex items-center gap-2 mb-3">
            <Calendar size={13} className="text-[#4A90E2]" />
            <span className="text-white font-bold text-sm">Schedule Meeting</span>
            <button onClick={() => setShowSched(false)} className="ml-auto">
              <X size={14} className="text-white/30" />
            </button>
          </div>
          <div className="flex gap-2 mb-3">
            {["Mon 28", "Tue 29", "Wed 30"].map(d => (
              <button key={d} className="flex-1 py-2 rounded-xl font-bold transition-all" style={{ fontSize: 11, backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.55)" }}>
                {d}
              </button>
            ))}
          </div>
          <button className="w-full py-2.5 rounded-xl text-white font-bold text-sm" style={{ backgroundColor: "#00A6A6" }}>
            Send Outlook Invite
          </button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-2" style={{ scrollbarWidth: "none" }}>
        {msgs.map(m => (
          <div key={m.id} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
            <div
              className="max-w-[75%] px-4 py-2.5 rounded-2xl"
              style={{
                backgroundColor: m.from === "me" ? "#00A6A6" : "#0D1E35",
                borderBottomRightRadius: m.from === "me" ? 6 : 16,
                borderBottomLeftRadius: m.from === "me" ? 16 : 6,
              }}
            >
              <p className="text-white text-sm leading-relaxed">{m.text}</p>
              <p className="mt-1 text-white/45" style={{ fontSize: 10 }}>{m.time}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 px-4 py-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex-1 flex items-center gap-2 rounded-2xl px-4 py-2.5" style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <input
            value={msg} onChange={e => setMsg(e.target.value)} placeholder="Message..."
            className="flex-1 bg-transparent text-white text-sm placeholder:text-white/20 outline-none"
          />
        </div>
        <button className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#00A6A6", boxShadow: "0 4px 12px rgba(0,166,166,0.3)" }}>
          <Send size={16} className="text-white" />
        </button>
      </div>
    </div>
  );
}

function MessagesScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [chatType, setChatType] = useState<"chats" | "groups">("chats");
  const [activeChat, setActiveChat] = useState<typeof CHATS[0] | null>(null);

  if (activeChat) return <ChatView chat={activeChat} onBack={() => setActiveChat(null)} />;

  const filtered = CHATS.filter(c => chatType === "chats" ? c.type === "direct" : c.type === "group");

  return (
    <div className="h-full flex flex-col" style={{ backgroundColor: "#070F1D" }}>
      <div className="px-5 pt-3 pb-3">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-white font-bold" style={{ fontSize: 26, fontFamily: "'Instrument Serif', serif" }}>Messages</h1>
          <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(0,166,166,0.15)", border: "1px solid rgba(0,166,166,0.25)" }}>
            <Edit3 size={16} className="text-[#00A6A6]" />
          </button>
        </div>
        <div className="flex items-center gap-3 rounded-2xl px-4 py-3 mb-3" style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <Search size={15} className="text-white/30" />
          <input placeholder="Search messages..." className="bg-transparent text-white text-sm placeholder:text-white/20 outline-none flex-1" />
        </div>
        <div className="flex p-1 rounded-2xl" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
          {(["chats", "groups"] as const).map(t => (
            <button
              key={t} onClick={() => setChatType(t)}
              className="flex-1 py-2 rounded-xl font-bold capitalize transition-all"
              style={{
                fontSize: 13,
                backgroundColor: chatType === t ? "#00A6A6" : "transparent",
                color: chatType === t ? "white" : "rgba(255,255,255,0.35)",
              }}
            >
              {t === "chats" ? "Direct" : "Groups"}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-5 mb-3 rounded-2xl p-3 flex items-center gap-3" style={{ background: "linear-gradient(to right, rgba(26,86,176,0.2), rgba(10,35,66,0.6))", border: "1px solid rgba(26,86,176,0.2)" }}>
        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(74,144,226,0.2)" }}>
          <Calendar size={14} className="text-[#4A90E2]" />
        </div>
        <div className="flex-1">
          <div className="text-white font-bold" style={{ fontSize: 12 }}>Outlook Calendar Sync</div>
          <div className="text-white/35" style={{ fontSize: 10 }}>Schedule meetings directly from chat</div>
        </div>
        <button className="text-[#4A90E2] font-bold" style={{ fontSize: 11 }}>Enable</button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 flex flex-col" style={{ scrollbarWidth: "none" }}>
        {filtered.map(chat => (
          <button
            key={chat.id} onClick={() => setActiveChat(chat)}
            className="flex items-center gap-3 py-3 text-left rounded-2xl px-3 transition-all hover:bg-white/[0.03]"
          >
            <div className="relative flex-shrink-0">
              {chat.photo ? (
                <Avatar name={chat.name} photo={chat.photo} size={48} />
              ) : (
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(0,166,166,0.15)", border: "1px solid rgba(0,166,166,0.25)" }}>
                  <Users size={18} className="text-[#00A6A6]" />
                </div>
              )}
              {chat.type === "direct" && (
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-[#070F1D]" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold text-sm">{chat.name}</span>
                <span className="text-white/30" style={{ fontSize: 10 }}>{chat.time}</span>
              </div>
              <div className="flex items-center justify-between mt-0.5">
                <span className="text-white/35 text-xs truncate">{chat.lastMessage}</span>
                {chat.unread > 0 && (
                  <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ml-2 bg-[#00A6A6]">
                    <span className="text-white font-bold" style={{ fontSize: 9 }}>{chat.unread}</span>
                  </div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── INSIGHTS SCREEN ──────────────────────────────────────────────────────────

function InsightsScreen({ navigate }: { navigate: (s: Screen) => void }) {
  return (
    <div className="h-full overflow-y-auto pb-6 flex flex-col gap-4" style={{ backgroundColor: "#070F1D", scrollbarWidth: "none" }}>
      <div className="px-5 pt-3">
        <h1 className="text-white font-bold" style={{ fontSize: 26, fontFamily: "'Instrument Serif', serif" }}>Reflect {"&"} Grow</h1>
        <p className="text-white/35 text-xs mt-0.5">Your networking journey</p>
      </div>

      <div className="grid grid-cols-3 gap-2.5 px-5">
        {[
          { label: "Connections", value: "12", sub: "this month", Icon: UserPlus, color: "#00A6A6" },
          { label: "Events", value: "3", sub: "attended", Icon: Calendar, color: "#7C3AED" },
          { label: "Reply Rate", value: "87%", sub: "avg response", Icon: Activity, color: "#D97706" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl p-3" style={{ backgroundColor: "#0D1E35", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="w-7 h-7 rounded-lg flex items-center justify-center mb-2" style={{ backgroundColor: `${s.color}1A` }}>
              <s.Icon size={13} style={{ color: s.color }} />
            </div>
            <div className="font-bold text-white" style={{ fontSize: 20 }}>{s.value}</div>
            <div className="text-white/30" style={{ fontSize: 10 }}>{s.label}</div>
            <div className="text-white/20" style={{ fontSize: 9 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="mx-5 rounded-3xl p-4" style={{ backgroundColor: "#0D1E35", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-white font-bold text-sm">Network Growth</span>
          <span className="text-[#00A6A6] font-bold" style={{ fontSize: 12 }}>+48% vs Q1</span>
        </div>
        <ResponsiveContainer width="100%" height={90}>
          <AreaChart data={NET_STATS} margin={{ top: 4, right: 4, bottom: 0, left: -28 }}>
            <defs>
              <linearGradient id="ng" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00A6A6" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#00A6A6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ backgroundColor: "#0D1E35", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "white", fontSize: 11, padding: "6px 12px" }}
              cursor={{ stroke: "rgba(0,166,166,0.3)", strokeWidth: 1 }}
            />
            <Area type="monotone" dataKey="connections" stroke="#00A6A6" strokeWidth={2} fill="url(#ng)" dot={false} activeDot={{ r: 4, fill: "#00A6A6" }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Reflection — Kimi Bagga */}
      <div className="px-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-white font-bold text-sm">Recent Reflection</span>
          <button className="text-[#00A6A6] font-bold" style={{ fontSize: 12 }}>View all</button>
        </div>
        <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#0D1E35", border: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="p-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="flex items-center gap-3">
              <Avatar name="Kimi Bagga" photo={kimiPhoto as string} size={44} />
              <div className="flex-1">
                <div className="text-white font-bold text-sm">Kimi Bagga</div>
                <div className="text-white/40 text-xs">Special Projects Lead</div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="px-2 py-0.5 rounded-full font-bold text-[#00A6A6]" style={{ fontSize: 10, backgroundColor: "rgba(0,166,166,0.15)" }}>Coffee Chat</span>
                  <span className="text-white/25" style={{ fontSize: 10 }}>24 Jul 2026</span>
                </div>
              </div>
              <div className="text-center">
                <div className="font-bold text-[#00A6A6]" style={{ fontSize: 22 }}>94%</div>
                <div className="text-white/25" style={{ fontSize: 9 }}>sentiment</div>
              </div>
            </div>
          </div>
          <div className="p-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ backgroundColor: "rgba(0,166,166,0.15)" }}>
                <Sparkles size={10} className="text-[#00A6A6]" />
              </div>
              <span className="text-white font-bold" style={{ fontSize: 12 }}>Key Takeaways</span>
            </div>
            {[
              "Kimi shared insights on a cross-divisional innovation project launching in Q4",
              "Potential collaboration opportunity on the Investec community impact programme",
              "Recommended connecting with the Social Impact team in Johannesburg",
            ].map((t, i) => (
              <div key={i} className="flex items-start gap-2 mb-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00A6A6] mt-1.5 flex-shrink-0" />
                <span className="text-white/55 leading-relaxed" style={{ fontSize: 11 }}>{t}</span>
              </div>
            ))}
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ backgroundColor: "rgba(124,58,237,0.15)" }}>
                <Target size={10} className="text-[#A78BFA]" />
              </div>
              <span className="text-white font-bold" style={{ fontSize: 12 }}>Suggested Next Steps</span>
            </div>
            {[
              "Share the Q4 innovation brief with Kimi ahead of the planning session",
              "Connect with the Social Impact team in Johannesburg by end of August",
              "Follow up on the community impact programme kickoff in September",
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-2 mb-1.5">
                <div className="w-4 h-4 rounded-full border border-[#00A6A6]/40 flex-shrink-0 mt-0.5" />
                <span className="text-white/55 leading-relaxed" style={{ fontSize: 11 }}>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="px-5">
        <span className="text-white font-bold text-sm">Relationship Timeline</span>
        <div className="mt-3">
          {[
            { date: "24 Jul", event: "Coffee chat with Kimi Bagga", type: "meeting" },
            { date: "20 Jul", event: "Attended Investment Insights Breakfast", type: "event" },
            { date: "15 Jul", event: "Connected with Joshua Hobbs", type: "connection" },
            { date: "10 Jul", event: "5K Run Club with Emily Grayston", type: "event" },
          ].map((item, i, arr) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="flex flex-col items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[#00A6A6] flex-shrink-0 mt-0.5" />
                {i < arr.length - 1 && <div className="w-px bg-white/8 my-1.5" style={{ height: 22 }} />}
              </div>
              <div className="pb-3">
                <span className="text-[#00A6A6] font-bold" style={{ fontSize: 10 }}>{item.date}</span>
                <p className="text-white/50 text-xs mt-0.5">{item.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── GOALS SCREEN ─────────────────────────────────────────────────────────────

function GoalsScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>> = {
    users: Users, calendar: Calendar, coffee: Coffee, globe: Globe,
  };

  return (
    <div className="h-full overflow-y-auto pb-6 flex flex-col gap-4" style={{ backgroundColor: "#070F1D", scrollbarWidth: "none" }}>
      <div className="px-5 pt-3 flex items-center justify-between">
        <div>
          <h1 className="text-white font-bold" style={{ fontSize: 26, fontFamily: "'Instrument Serif', serif" }}>My Goals</h1>
          <p className="text-white/35 text-xs mt-0.5">2 of 4 goals on track</p>
        </div>
        <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(0,166,166,0.15)", border: "1px solid rgba(0,166,166,0.25)" }}>
          <Plus size={18} className="text-[#00A6A6]" />
        </button>
      </div>

      <div
        className="mx-5 rounded-3xl p-5"
        style={{ background: "linear-gradient(135deg, rgba(0,166,166,0.18) 0%, rgba(10,35,66,0.8) 100%)", border: "1px solid rgba(0,166,166,0.2)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-white font-bold">Overall Progress</span>
          <span className="text-[#00A6A6] font-bold">58%</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
          <div className="h-full rounded-full" style={{ width: "58%", background: "linear-gradient(to right, #00A6A6, #00C8C8)" }} />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-white/30" style={{ fontSize: 10 }}>6 milestones completed</span>
          <span className="text-white/30" style={{ fontSize: 10 }}>Jul 2026</span>
        </div>
      </div>

      <div className="px-5 flex flex-col gap-3">
        {GOALS_DATA.map(goal => {
          const Icon = iconMap[goal.iconKey] || Target;
          const pct = Math.round((goal.progress / goal.total) * 100);
          const done = goal.progress >= goal.total;
          const iconColor = done ? "#00A6A6" : goal.category === "social" ? "#A78BFA" : "#4A90E2";
          const iconBg = done ? "rgba(0,166,166,0.2)" : goal.category === "social" ? "rgba(124,58,237,0.15)" : "rgba(26,86,176,0.15)";

          return (
            <div key={goal.id} className="rounded-3xl p-4" style={{ backgroundColor: "#0D1E35", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: iconBg }}>
                  <Icon size={18} style={{ color: iconColor }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold text-sm">{goal.title}</span>
                    {done && <CheckCircle size={14} className="text-[#00A6A6]" />}
                  </div>
                  <p className="text-white/40 text-xs mt-0.5 leading-relaxed">{goal.description}</p>
                </div>
              </div>
              <div className="mb-3">
                <div className="flex justify-between mb-1.5">
                  <span className="text-white/35" style={{ fontSize: 10 }}>{goal.progress} of {goal.total} completed</span>
                  <span className="font-bold" style={{ fontSize: 10, color: done ? "#00A6A6" : "rgba(255,255,255,0.35)" }}>{pct}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, background: done ? "#00A6A6" : "linear-gradient(to right, #00A6A6, #4A90E2)" }}
                  />
                </div>
              </div>
              {goal.milestones.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {goal.milestones.map((m, i) => (
                    <span key={i} className="flex items-center gap-1 px-2 py-1 rounded-full text-[#00A6A6]" style={{ fontSize: 10, backgroundColor: "rgba(0,166,166,0.1)" }}>
                      <CheckCircle size={9} />{m}
                    </span>
                  ))}
                </div>
              )}
              <div className="flex items-center gap-1">
                <Clock size={10} className="text-white/20" />
                <span className="text-white/20" style={{ fontSize: 10 }}>Deadline: {goal.deadline}</span>
              </div>
            </div>
          );
        })}
        <div className="rounded-3xl p-4 flex items-center gap-3" style={{ border: "1.5px dashed rgba(255,255,255,0.1)" }}>
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(255,255,255,0.04)" }}>
            <Lightbulb size={18} className="text-white/25" />
          </div>
          <div className="flex-1">
            <div className="text-white/40 font-bold text-sm">Suggested: Mentor a Junior</div>
            <div className="text-white/20 text-xs mt-0.5">Recommended based on your 2+ year tenure</div>
          </div>
          <Plus size={16} className="text-white/25" />
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE SCREEN ───────────────────────────────────────────────────────────

function ProfileScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [pref, setPref] = useState<"professional" | "social" | "both">("both");

  return (
    <div className="h-full overflow-y-auto pb-6 flex flex-col gap-4" style={{ backgroundColor: "#070F1D", scrollbarWidth: "none" }}>
      <div className="px-5 pt-3 flex items-center justify-between">
        <h1 className="text-white font-bold" style={{ fontSize: 26, fontFamily: "'Instrument Serif', serif" }}>Profile</h1>
        <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <Settings size={16} className="text-white/55" />
        </button>
      </div>

      {/* Profile card */}
      <div className="mx-5 rounded-3xl overflow-hidden" style={{ backgroundColor: "#0D1E35", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="relative overflow-hidden" style={{ height: 80, backgroundColor: "#0A2342" }}>
          <div className="absolute inset-0 opacity-[0.08]" style={{
            backgroundImage: "repeating-linear-gradient(-45deg, #00A6A6 0, #00A6A6 2.5px, transparent 2.5px, transparent 24px)",
          }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(0,166,166,0.15) 0%, transparent 60%)" }} />
        </div>
        <div className="px-4 pb-4">
          <div className="flex items-end justify-between -mt-8 mb-3">
            <div className="relative">
              <div
                className="rounded-full border-4 border-[#0D1E35] overflow-hidden flex-shrink-0"
                style={{ width: 64, height: 64 }}
              >
                <ImageWithFallback
                  src={ellisPhoto}
                  alt="Ellis Wadsworth"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center top" }}
                />
              </div>
              <button className="absolute bottom-0 right-0 w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0D1E35]" style={{ backgroundColor: "#00A6A6" }}>
                <Camera size={9} className="text-white" />
              </button>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl" style={{ backgroundColor: "rgba(0,166,166,0.12)", border: "1px solid rgba(0,166,166,0.3)" }}>
              <Edit3 size={12} className="text-[#00A6A6]" />
              <span className="text-[#00A6A6] font-bold" style={{ fontSize: 12 }}>Edit</span>
            </button>
          </div>
          <h2 className="text-white font-bold" style={{ fontSize: 18 }}>Ellis Wadsworth</h2>
          <p className="text-white/45 text-sm">Senior Associate · Investment Banking</p>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1">
              <MapPin size={11} className="text-[#00A6A6]" />
              <span className="text-white/40 text-xs">Canary Wharf, London</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={11} className="text-[#00A6A6]" />
              <span className="text-white/40 text-xs">2 yrs 4 mo</span>
            </div>
          </div>
        </div>
        <div className="flex" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          {[{ l: "Connections", v: "47" }, { l: "Events", v: "8" }, { l: "Streak", v: "14d" }].map((s, i) => (
            <div key={s.l} className="flex-1 py-3 text-center" style={{ borderRight: i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
              <div className="text-white font-bold" style={{ fontSize: 18 }}>{s.v}</div>
              <div className="text-white/30" style={{ fontSize: 10 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5">
        <div className="text-white/35 font-bold uppercase tracking-widest mb-2" style={{ fontSize: 10 }}>Networking Preference</div>
        <div className="flex p-1 rounded-2xl" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
          {(["professional", "social", "both"] as const).map(p => (
            <button
              key={p} onClick={() => setPref(p)}
              className="flex-1 py-2 rounded-xl font-bold capitalize transition-all"
              style={{
                fontSize: 11,
                backgroundColor: pref === p ? "#00A6A6" : "transparent",
                color: pref === p ? "white" : "rgba(255,255,255,0.3)",
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-5 rounded-2xl p-4" style={{ backgroundColor: "#0D1E35", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Heart size={13} className="text-[#00A6A6]" />
            <span className="text-white font-bold text-sm">Interests</span>
          </div>
          <button className="text-[#00A6A6] font-bold" style={{ fontSize: 12 }}>+ Add</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {["Running", "Photography", "Fintech", "Travel", "Investment Research", "Music"].map(i => (
            <span key={i} className="px-3 py-1.5 rounded-full text-white/55 text-xs border" style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}>
              {i}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-5 rounded-2xl p-4" style={{ backgroundColor: "#0D1E35", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2 mb-3">
          <Globe size={13} className="text-[#00A6A6]" />
          <span className="text-white font-bold text-sm">Languages</span>
        </div>
        <div className="flex gap-2">
          {[{ lang: "English", level: "Native" }, { lang: "French", level: "Conversational" }].map(l => (
            <div key={l.lang} className="flex-1 rounded-xl p-3" style={{ backgroundColor: "rgba(255,255,255,0.04)" }}>
              <div className="text-white font-bold text-sm">{l.lang}</div>
              <div className="text-white/30 text-xs">{l.level}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-5 rounded-2xl p-4" style={{ backgroundColor: "#0D1E35", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2 mb-2">
          <Globe size={13} className="text-[#00A6A6]" />
          <span className="text-white font-bold text-sm">Background</span>
        </div>
        <p className="text-white/45 text-xs leading-relaxed">
          United Kingdom · Based in London
        </p>
      </div>

      <div className="mx-5 flex flex-col gap-2">
        {[
          { label: "Privacy Settings", Icon: Shield },
          { label: "Notification Preferences", Icon: Bell },
          { label: "Connected Calendars", Icon: Calendar },
        ].map(item => (
          <button key={item.label} className="flex items-center gap-3 px-4 py-3 rounded-2xl transition-all" style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <item.Icon size={16} className="text-white/35" />
            <span className="text-white/55 text-sm flex-1 text-left">{item.label}</span>
            <ChevronRight size={14} className="text-white/20" />
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [loggedIn, setLoggedIn] = useState(false);

  const navigate = (s: Screen) => setScreen(s);
  const handleLogin = () => { setLoggedIn(true); setScreen("home"); };
  const jumpTo = (s: Screen) => {
    setLoggedIn(s !== "login" && s !== "signup");
    setScreen(s);
  };

  const SELECTOR_SCREENS: { id: Screen; label: string }[] = [
    { id: "login", label: "Login" },
    { id: "signup", label: "Sign Up" },
    { id: "home", label: "Home" },
    { id: "network", label: "Network" },
    { id: "messages", label: "Messages" },
    { id: "insights", label: "Insights" },
    { id: "goals", label: "Goals" },
    { id: "profile", label: "Profile" },
  ];

  return (
    <div
      className="min-h-[100dvh] md:min-h-screen flex flex-col items-center justify-center md:py-8 md:px-4 relative overflow-hidden"
      style={{ background: "#0A2342", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: "repeating-linear-gradient(-45deg, transparent, transparent 22px, rgba(0,166,166,0.025) 22px, rgba(0,166,166,0.025) 24px)",
      }} />
      <div className="absolute inset-0 pointer-events-none hidden md:flex items-center justify-center">
        <div className="rounded-full" style={{ width: 600, height: 600, background: "radial-gradient(circle, rgba(0,166,166,0.06) 0%, transparent 65%)" }} />
      </div>

      <div className="relative hidden md:flex items-center gap-3 mb-5">
        <ZebraLogo size={34} />
        <div>
          <div className="text-white font-bold" style={{ fontSize: 20, fontFamily: "'Instrument Serif', serif", letterSpacing: -0.3 }}>
            Shared Stripes
          </div>
          <div className="text-[#00A6A6] font-bold uppercase tracking-[3px]" style={{ fontSize: 9 }}>by Investec</div>
        </div>
      </div>

      <div className="relative flex items-start gap-5 w-full md:w-auto justify-center">
        {/* Phone frame */}
        <div
          style={{
            width: "min(100vw, 390px)",
            height: "100dvh",
            maxHeight: 844,
            borderRadius: "clamp(0px, 8vw, 52px)",
            backgroundColor: "#060D1B",
            border: "1.5px solid rgba(255,255,255,0.12)",
            boxShadow: "0 0 0 1px rgba(0,0,0,0.6), 0 0 60px rgba(0,166,166,0.1), 0 40px 100px rgba(0,0,0,0.85)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            position: "relative",
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
          }}
        >
          <div style={{
            position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)",
            width: 126, height: 34, backgroundColor: "#000", borderRadius: 20, zIndex: 100,
          }} />
          <StatusBar />
          <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
            {screen === "login" && <LoginScreen onLogin={handleLogin} onSignup={() => setScreen("signup")} />}
            {screen === "signup" && <SignupScreen onBack={() => setScreen("login")} onComplete={handleLogin} />}
            {loggedIn && screen === "home" && <HomeScreen navigate={navigate} />}
            {loggedIn && screen === "network" && <NetworkScreen navigate={navigate} />}
            {loggedIn && screen === "messages" && <MessagesScreen navigate={navigate} />}
            {loggedIn && screen === "insights" && <InsightsScreen navigate={navigate} />}
            {loggedIn && screen === "goals" && <GoalsScreen navigate={navigate} />}
            {loggedIn && screen === "profile" && <ProfileScreen navigate={navigate} />}
          </div>
          {loggedIn && <BottomNav current={screen} navigate={navigate} />}
          <div style={{ height: 26, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#060D1B" }}>
            <div style={{ width: 134, height: 5, backgroundColor: "rgba(255,255,255,0.22)", borderRadius: 3 }} />
          </div>
        </div>

        {/* Screen selector */}
        <div className="hidden md:flex flex-col gap-1.5 pt-20 flex-shrink-0">
          <div className="text-white/25 font-bold uppercase tracking-widest mb-1.5" style={{ fontSize: 9 }}>Screens</div>
          {SELECTOR_SCREENS.map(s => (
            <button
              key={s.id}
              onClick={() => jumpTo(s.id)}
              className="text-left px-4 py-2 rounded-xl font-semibold transition-all"
              style={{
                fontSize: 12,
                backgroundColor: screen === s.id ? "#00A6A6" : "rgba(255,255,255,0.04)",
                color: screen === s.id ? "white" : "rgba(255,255,255,0.4)",
                border: screen === s.id ? "none" : "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {s.label}
            </button>
          ))}
          <div className="mt-5 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="text-white/20 leading-relaxed" style={{ fontSize: 10 }}>
              Shared Stripes<br />
              Design Prototype<br />
              v1.0 · 2026
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
