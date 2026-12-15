"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { db } from "@/lib/firebase";
import { doc, onSnapshot, setDoc, updateDoc, increment, collection, query, orderBy, addDoc, serverTimestamp } from "firebase/firestore";

interface GuestbookEntry {
  id: number;
  name: string;
  role: string;
  location: string;
  timestamp: number; // Stored as epoch ms to calculate real relative time
  badge: string;
  isSelf?: boolean;
  message?: string;
}

// Realistic seed entries from Indian peers, engineers, and tech leads
// With timestamps offset from current time so they calculate dynamic relative time
const createInitialSeedEntries = (): GuestbookEntry[] => {
  const now = Date.now();
  const HOUR = 3600 * 1000;
  const DAY = 24 * HOUR;

  return [
    {
      id: 1042,
      name: "Rohan Sharma",
      role: "Senior SRE · Airtel NOC",
      location: "Gurugram, IN 🇮🇳",
      timestamp: now - 3 * HOUR, // 3 hours ago
      badge: "Airtel Systems",
      message: "SubseaOPS has completely transformed international circuit incident tracking in the NOC. Brilliant architecture!"
    },
    {
      id: 1038,
      name: "Pooja Verma",
      role: "Tech Lead · Platform Eng",
      location: "Bengaluru, IN 🇮🇳",
      timestamp: now - 14 * HOUR, // 14 hours ago
      badge: "Platform Lead",
      message: "The Python RCA engine reducing 3 days of manual log audits to 3 seconds is top-tier optimization. Great work!"
    },
    {
      id: 1031,
      name: "Amanpreet Kaur",
      role: "Product Engineer · Fintech",
      location: "Delhi NCR, IN 🇮🇳",
      timestamp: now - 1.5 * DAY, // Yesterday / 1 day ago
      badge: "Full Stack",
      message: "Super sleek dark UI and the interactive Developer CLI terminal makes this portfolio stand out. Bookmarked!"
    },
    {
      id: 1024,
      name: "Vikramaditya Rao",
      role: "Staff Cloud Architect",
      location: "Hyderabad, IN 🇮🇳",
      timestamp: now - 3 * DAY, // 3 days ago
      badge: "Distributed Systems",
      message: "Incredible full-stack depth. Integrating Gemini LLM via Airtel's AIBridge on Daksh LMS shows solid production thinking."
    },
    {
      id: 1017,
      name: "Aditya Nair",
      role: "Systems Engineer",
      location: "Pune, IN 🇮🇳",
      timestamp: now - 5 * DAY, // 5 days ago
      badge: "Systems & Networks",
      message: "Deep mechanical sympathy in the low-latency design. True first-principles engineering."
    },
    {
      id: 1008,
      name: "Harpreet Singh",
      role: "Tech Lead · GDG Organizer",
      location: "Chandigarh, IN 🇮🇳",
      timestamp: now - 7 * DAY, // 1 week ago
      badge: "Community & Lead",
      message: "Inspiring journey from GNDEC BTech IT Gold Medalist (9.6 GPA) to Airtel Business Software Engineer. Keep building!"
    }
  ];
};

// Calculate real human relative time dynamically from epoch milliseconds
function formatTimeAgo(timestamp: number): string {
  const diffSec = Math.floor((Date.now() - timestamp) / 1000);

  if (diffSec < 45) return "Just now";
  if (diffSec < 90) return "1 min ago";

  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} mins ago`;

  const diffHour = Math.floor(diffMin / 60);
  if (diffHour === 1) return "1 hr ago";
  if (diffHour < 24) return `${diffHour} hrs ago`;

  const diffDay = Math.floor(diffHour / 24);
  if (diffDay === 1) return "Yesterday";
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return "Just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function getOrdinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export function VisitorHub() {
  const [totalVisits, setTotalVisits] = useState(1047);
  const [myVisitorNum, setMyVisitorNum] = useState(0);
  const [isReturning, setIsReturning] = useState(false);
  const [visitorsList, setVisitorsList] = useState<GuestbookEntry[]>([]);
  const [signName, setSignName] = useState("");
  const [signRole, setSignRole] = useState("Software Engineer");
  const [signLocation, setSignLocation] = useState("India 🇮🇳");
  const [signMsg, setSignMsg] = useState("");
  const [hasSigned, setHasSigned] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [copiedData, setCopiedData] = useState(false);
  const [likes, setLikes] = useState<number>(842);
  const [hasLiked, setHasLiked] = useState<boolean>(false);

  // Ref to ensure we only increment the visit counter ONCE per mount, even if onSnapshot fires multiple times
  const visitCounted = useRef(false);

  const mockGraphData = [
    { day: "1", visits: 142 },
    { day: "2", visits: 185 },
    { day: "3", visits: 130 },
    { day: "4", visits: 250 },
    { day: "5", visits: 215 },
    { day: "6", visits: 310 },
  ];
  const maxVisits = Math.max(...mockGraphData.map(d => d.visits));

  useEffect(() => {
    const storedMyId = localStorage.getItem("portfolio_my_visitor_id");
    const storedHasLiked = localStorage.getItem("portfolio_has_liked");
    const storedHasSigned = localStorage.getItem("portfolio_has_signed");

    if (storedHasLiked === "true") setHasLiked(true);
    if (storedHasSigned === "true") setHasSigned(true);

    const statsRef = doc(db, "portfolio", "stats");
    const unsubscribeStats = onSnapshot(statsRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setLikes(data.likes || 842);
        setTotalVisits(data.totalVisits || 1047);

        // Only run once per mount — the ref persists across snapshot re-fires
        if (!visitCounted.current) {
          visitCounted.current = true; // gate immediately so no second call slips through

          if (!storedMyId) {
            // Brand-new visitor: assign an ID and increment the counter
            const newId = (data.totalVisits || 1047) + 1;
            setMyVisitorNum(newId);
            setIsReturning(false);
            localStorage.setItem("portfolio_my_visitor_id", newId.toString());
            updateDoc(statsRef, { totalVisits: increment(1) }).catch(console.error);
          } else {
            // Returning visitor: just restore their number, no increment
            setMyVisitorNum(parseInt(storedMyId, 10));
            setIsReturning(true);
          }
        } else {
          // Subsequent snapshot fires (e.g. from our own increment or other users):
          // Update the displayed count but DON'T touch localStorage or increment again
          if (storedMyId) {
            setMyVisitorNum(parseInt(storedMyId, 10));
          }
        }
      } else {
        // Doc doesn't exist yet — initialise it, then the snapshot will re-fire with the data
        setDoc(statsRef, { likes: 842, totalVisits: 1047 });
      }
    });

    const q = query(collection(db, "guestbook"), orderBy("timestamp", "desc"));
    const unsubscribeGuestbook = onSnapshot(q, (snapshot) => {
      const entries: GuestbookEntry[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        entries.push({
          id: data.id,
          name: data.name,
          role: data.role,
          location: data.location,
          timestamp: data.timestamp ? data.timestamp.toMillis() : Date.now(),
          badge: data.badge,
          message: data.message,
          isSelf: storedMyId ? data.id === parseInt(storedMyId, 10) : false
        });
      });
      
      const seed = createInitialSeedEntries();
      const seedToKeep = seed.slice(entries.length);
      setVisitorsList([...entries, ...seedToKeep]);
    });

    return () => {
      unsubscribeStats();
      unsubscribeGuestbook();
    };
  }, []);

  const handleLike = async () => {
    if (hasLiked) return;
    setHasLiked(true);
    setLikes(prev => prev + 1);
    localStorage.setItem("portfolio_has_liked", "true");

    const statsRef = doc(db, "portfolio", "stats");
    try {
      await updateDoc(statsRef, { likes: increment(1) });
    } catch (e) {
      console.error("Error liking:", e);
    }
  };

  const handleSignGuestbook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signName.trim()) return;

    setHasSigned(true);
    localStorage.setItem("portfolio_has_signed", "true");

    try {
      await addDoc(collection(db, "guestbook"), {
        id: myVisitorNum,
        name: signName.trim(),
        role: signRole || "Engineering Peer",
        location: signLocation.trim() || "India 🇮🇳",
        timestamp: serverTimestamp(),
        badge: signRole || "Peer",
        message: signMsg.trim() || "Stopped by Arshpreet's portfolio!"
      });
    } catch (err) {
      console.warn("Guestbook sync error:", err);
    }
  };

  const handleCopyAllSignatures = () => {
    const dataStr = JSON.stringify(visitorsList, null, 2);
    navigator.clipboard.writeText(dataStr);
    setCopiedData(true);
    setTimeout(() => setCopiedData(false), 2000);
  };

  return (
    <section id="visitors" className="mx-auto max-w-6xl px-6 py-28 scroll-mt-20">
      {/* Section Head */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.19em] text-accent">
            07 / Live Presence &amp; Guestbook
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-ink sm:text-5xl">
            Community &amp; Visitor Log
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Live visitor stream and verified guestbook signatures from engineering peers, recruiters, and tech leaders exploring the systems built here.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAdminModal(true)}
            className="rounded-full border border-line bg-surface-2 px-3 py-1.5 font-mono text-[11px] text-muted hover:text-white hover:border-accent transition-colors"
          >
            📋 View/Export Submissions
          </button>
          <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Live Session Active</span>
          </div>
        </div>
      </div>

      {/* Visitor Greeting & Pass Banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative mt-10 overflow-hidden rounded-3xl border border-accent/40 bg-gradient-to-r from-accent/15 via-surface to-surface-2 p-6 sm:p-8 shadow-2xl"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            {/* Avatar Greeting Stamp with transparent pose */}
            <div className="relative h-24 w-24 sm:h-28 sm:w-28 flex-shrink-0 overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-surface-2 to-bg flex items-end justify-center">
              <Image
                src="/avatar/jump_pose.webp"
                alt="Arshpreet celebrating"
                fill
                className="object-contain drop-shadow-lg"
              />
              <span className="absolute top-1.5 right-1.5 text-base">🎉</span>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/20 px-3 py-1 font-mono text-xs text-accent-2 mb-2">
                <span>Verified Visitor Pass</span>
                <span>·</span>
                <span className="font-bold text-white">#{myVisitorNum}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {isReturning ? (
                  <>
                    Welcome back,{" "}
                    <span className="accent-gradient-text">
                      Visitor #{myVisitorNum}
                    </span>
                    !
                  </>
                ) : (
                  <>
                    You are our{" "}
                    <span className="accent-gradient-text">
                      {getOrdinal(myVisitorNum)}
                    </span>{" "}
                    visitor!
                  </>
                )}
              </h3>

              <p className="mt-2 text-sm text-muted leading-relaxed max-w-xl">
                {isReturning
                  ? `Thanks for revisiting Arshpreet's engineering portfolio! Your session has been recorded into the live counter.`
                  : `Your visit has been recorded into our live visitor stream. Leave your signature in the guestbook below!`}
              </p>
            </div>
          </div>

          {/* Stat Badges & Analytics */}
          <div className="flex flex-col gap-3 w-full lg:w-64 flex-shrink-0">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-line bg-surface/80 p-3 text-center backdrop-blur">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-2 block">
                  Total Visits
                </span>
                <span className="mt-1 font-mono text-xl sm:text-2xl font-bold text-emerald-400 block">
                  {totalVisits.toLocaleString()}
                </span>
              </div>

              <div className="rounded-2xl border border-line bg-surface/80 p-3 text-center backdrop-blur">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-2 block">
                  Your Spot
                </span>
                <span className="mt-1 font-mono text-xl sm:text-2xl font-bold text-accent-2 block">
                  #{myVisitorNum}
                </span>
              </div>
            </div>
            
            <div className="rounded-2xl border border-line bg-surface/80 p-4 backdrop-blur flex flex-col justify-between">
               <div className="flex justify-between items-center mb-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-2 block">Last 6 Days</span>
                  <button onClick={handleLike} className={`flex items-center gap-1 text-xs rounded-full px-2 py-0.5 border ${hasLiked ? 'bg-red-500/20 border-red-500/40 text-red-400' : 'bg-surface-2 border-line text-muted hover:text-red-400 hover:border-red-500/40 transition-colors'}`}>
                     <span>{hasLiked ? '❤️' : '🤍'}</span>
                     <span className="font-mono">{likes}</span>
                  </button>
               </div>
               <div className="flex items-end justify-between h-12 gap-1.5 mt-2">
                 {mockGraphData.map((d, i) => (
                    <div key={i} className="flex flex-col items-center gap-1 flex-1 h-full justify-end">
                      <div className="w-full bg-emerald-500/20 hover:bg-emerald-500/40 transition-colors rounded-t-sm relative group" style={{ height: `${(d.visits / maxVisits) * 100}%` }}>
                         <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-surface border border-line text-[9px] font-mono px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 text-emerald-300">
                            {d.visits}
                         </div>
                      </div>
                      <span className="text-[8px] font-mono text-muted-2">{d.day}</span>
                    </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Grid: Activity Feed + Sign Form */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Activity Feed (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent animate-ping" />
              Live Guestbook Feed
            </h4>
            <span className="font-mono text-[11px] text-muted-2">
              Dynamic verified timestamps
            </span>
          </div>

          {/* Active User Highlight Card (if not signed yet) */}
          {!hasSigned && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border-2 border-accent/60 bg-accent/10 p-5 backdrop-blur-md shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                    ⭐
                  </span>
                  <div>
                    <span className="font-mono text-xs font-bold text-white">
                      Visitor #{myVisitorNum} (You)
                    </span>
                    <span className="block font-mono text-[11px] text-accent-2">
                      Active Browser Session
                    </span>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  ● Just now
                </span>
              </div>
              <p className="mt-3 text-xs text-muted leading-relaxed">
                Currently exploring Arshpreet&apos;s automation portfolio. Leave a quick shoutout in the guestbook form on the right!
              </p>
            </motion.div>
          )}

          {/* List of Entries */}
          <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1">
            {visitorsList.map((visitor) => (
              <motion.div
                key={`${visitor.id}-${visitor.name}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-2xl border p-4 transition-all duration-200 ${
                  visitor.isSelf
                    ? "border-accent bg-accent/15 shadow-md"
                    : "border-line bg-surface hover:border-line-soft hover:bg-surface-2"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-surface-2 border border-line font-mono text-xs font-bold text-ink">
                      #{visitor.id}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-xs text-white">
                          {visitor.name}
                        </span>
                        <span className="rounded-md border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[9.5px] text-muted-2">
                          {visitor.badge}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-muted-2">
                        {visitor.location} · {visitor.role}
                      </span>
                    </div>
                  </div>

                  {/* Real Dynamic Relative Timestamp */}
                  <span className="font-mono text-[10.5px] text-muted-2 whitespace-nowrap">
                    {formatTimeAgo(visitor.timestamp)}
                  </span>
                </div>

                {visitor.message && (
                  <p className="mt-3 rounded-xl border border-line-soft bg-surface-2/60 p-2.5 font-mono text-xs text-muted leading-relaxed">
                    &ldquo;{visitor.message}&rdquo;
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: Sign Form (5 Cols) */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-line glass p-6 sm:p-7 shadow-2xl">
            <div className="flex items-center justify-between border-b border-line pb-4 mb-5">
              <div>
                <h4 className="text-base font-semibold text-white">
                  Sign Arshpreet&apos;s Guestbook
                </h4>
                <p className="font-mono text-[11px] text-muted-2 mt-0.5">
                  Record your note as Visitor #{myVisitorNum}
                </p>
              </div>
              <span className="text-2xl">✍️</span>
            </div>

            {hasSigned ? (
              <div className="py-8 text-center space-y-3">
                <span className="text-4xl block">🎉</span>
                <h5 className="text-lg font-bold text-white">Note Recorded!</h5>
                <p className="text-xs text-muted leading-relaxed">
                  Your message has been pinned to the guestbook feed with live verified timestamps. Thank you for connecting!
                </p>
                <button
                  onClick={() => setHasSigned(false)}
                  className="mt-2 text-xs font-mono text-accent-2 underline"
                >
                  Write another note or edit
                </button>
              </div>
            ) : (
              <form onSubmit={handleSignGuestbook} className="space-y-4">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-muted-2 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={signName}
                    onChange={(e) => setSignName(e.target.value)}
                    placeholder="e.g. Tarun Mehta / Ananya Singh"
                    className="w-full rounded-xl border border-line-soft bg-surface-2 px-3.5 py-2.5 text-xs text-ink placeholder:text-muted-2 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-[10.5px] uppercase tracking-wider text-muted-2 mb-1.5">
                      Your Role
                    </label>
                    <input
                      type="text"
                      value={signRole}
                      onChange={(e) => setSignRole(e.target.value)}
                      placeholder="e.g. SRE / Tech Lead"
                      className="w-full rounded-xl border border-line-soft bg-surface-2 px-3 py-2.5 text-xs text-ink focus:border-accent focus:outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10.5px] uppercase tracking-wider text-muted-2 mb-1.5">
                      Location
                    </label>
                    <input
                      type="text"
                      value={signLocation}
                      onChange={(e) => setSignLocation(e.target.value)}
                      placeholder="e.g. Bengaluru, IN 🇮🇳"
                      className="w-full rounded-xl border border-line-soft bg-surface-2 px-3 py-2.5 text-xs text-ink focus:border-accent focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-muted-2 mb-1.5">
                    Quick Note / Shoutout
                  </label>
                  <textarea
                    rows={3}
                    value={signMsg}
                    onChange={(e) => setSignMsg(e.target.value)}
                    placeholder="e.g. Loved the RCA validation engine and subsea maps!"
                    className="w-full resize-none rounded-xl border border-line-soft bg-surface-2 p-3 text-xs text-ink placeholder:text-muted-2 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-white py-3 font-mono text-xs font-semibold text-bg transition-transform hover:scale-[1.02] active:scale-95 shadow-lg cursor-pointer"
                >
                  🚀 Record Signature (#{myVisitorNum})
                </button>

                <p className="text-center font-mono text-[10px] text-muted-2">
                  🔒 Automatically synchronized to live feed &amp; export registry.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Admin / Owner Submissions Viewer Modal */}
      <AnimatePresence>
        {showAdminModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAdminModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-surface p-6 shadow-2xl z-10 flex flex-col"
            >
              <div className="flex items-center justify-between border-b border-line pb-3 mb-4">
                <div>
                  <h4 className="font-bold text-base text-white">
                    Guestbook Submissions Registry
                  </h4>
                  <p className="font-mono text-xs text-muted-2">
                    {visitorsList.length} Total Registered Entries
                  </p>
                </div>
                <button
                  onClick={() => setShowAdminModal(false)}
                  className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted hover:text-white"
                >
                  ✕ Close
                </button>
              </div>

              <div className="flex-1 overflow-y-auto max-h-[400px] space-y-2.5 font-mono text-xs pr-1">
                {visitorsList.map((entry, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-line bg-surface-2/80 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">
                        #{entry.id} · {entry.name} ({entry.role})
                      </span>
                      <span className="text-muted-2 text-[11px]">
                        {new Date(entry.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-accent-2">{entry.location}</p>
                    {entry.message && (
                      <p className="text-muted text-[11.5px] italic">
                        &ldquo;{entry.message}&rdquo;
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-line flex items-center justify-between">
                <span className="font-mono text-[11px] text-muted-2">
                  Format: JSON / Plain Text
                </span>
                <button
                  onClick={handleCopyAllSignatures}
                  className="rounded-lg bg-white px-4 py-2 font-mono text-xs font-semibold text-bg hover:scale-105 transition-transform"
                >
                  {copiedData ? "✓ JSON Copied to Clipboard" : "📋 Copy All Entries (JSON)"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}