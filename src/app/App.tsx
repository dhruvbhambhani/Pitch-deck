import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Shield, Zap, Users, TrendingUp, Target, AlertTriangle, CheckCircle, GraduationCap } from "lucide-react";

// ─── Slide header ──────────────────────────────────────────────────────────────
function SlideHeader({ tag, slide }: { tag: string; slide: string }) {
  return (
    <div className="flex items-center justify-between mb-8">
      <span
        className="text-xs tracking-[0.22em] uppercase"
        style={{ fontFamily: "DM Sans, sans-serif", color: "var(--accent)" }}
      >
        {tag}
      </span>
      <span
        className="text-xs tracking-widest"
        style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}
      >
        {slide}
      </span>
    </div>
  );
}

// ─── Slide 1: Cover ────────────────────────────────────────────────────────────
function CoverSlide() {
  return (
    <div className="relative w-full h-full flex overflow-hidden">
      {/* Left panel */}
      <div className="flex-1 flex flex-col justify-between p-16 z-10">
        <div>
          <div className="flex items-center gap-3 mb-14">
            <div className="h-px w-8" style={{ background: "var(--accent)" }} />
            <p
              className="text-xs tracking-[0.28em] uppercase"
              style={{ color: "var(--accent)", fontFamily: "DM Sans, sans-serif" }}
            >
              Powell Industries · Internal Initiative
            </p>
          </div>
          <h1
            className="text-6xl font-semibold leading-[1.06] mb-6"
            style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}
          >
            Robotics/AI<br />
            <em style={{ color: "var(--accent)", fontStyle: "italic" }}>Division</em>
          </h1>
          <p
            className="text-lg font-light leading-relaxed max-w-md mt-8"
            style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}
          >
            A force-multiplier strategy to eliminate manufacturing choke points,
            without disrupting operations or threatening the culture that makes Powell what it is.
          </p>
        </div>

        <div className="flex items-start gap-12 border-t pt-8" style={{ borderColor: "var(--border)" }}>
          <div>
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--muted-foreground)", fontFamily: "DM Sans, sans-serif" }}>Proposed By</p>
            <p className="text-base font-medium" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--foreground)" }}>Dhruv Bhambhani</p>
            <p className="text-sm" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>R&D SWE Intern</p>
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--muted-foreground)", fontFamily: "DM Sans, sans-serif" }}>Audience</p>
            <p className="text-base font-medium" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--foreground)" }}>Brett Cope</p>
            <p className="text-sm" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>CEO</p>
            <p className="text-base font-medium mt-2" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--foreground)" }}>Scott Jahn</p>
            <p className="text-sm" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>Manufacturing Manager</p>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="w-[400px] relative flex-shrink-0" style={{ background: "var(--card)" }}>
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, transparent 38%, var(--accent) 38%, var(--accent) 42%, transparent 42%)",
            opacity: 0.12,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span
            className="text-[14rem] font-bold leading-none select-none"
            style={{ fontFamily: "Playfair Display, serif", color: "var(--accent)", opacity: 0.05 }}
          >
            PI
          </span>
        </div>
        <div className="absolute bottom-16 left-0 right-0 flex flex-col gap-8 px-12">
          {[
            { value: "$1.8B", label: "Current Backlog" },
            { value: "75+", label: "Years of Powell Culture" },
            { value: "$400M", label: "Data Center Contract" },
          ].map((stat) => (
            <div key={stat.label} className="border-l-2 pl-4" style={{ borderColor: "var(--accent)" }}>
              <p className="text-3xl font-semibold" style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}>
                {stat.value}
              </p>
              <p className="text-xs uppercase tracking-widest mt-0.5" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Slide 2: The Ohio Problem ─────────────────────────────────────────────────
function OhioSlide() {
  const failures = [
    {
      label: "Rigid Code",
      impact: "Third-party software can't adapt to variance in heavy steel parts without costly change orders — every Powell job is custom-engineered.",
    },
    {
      label: "Multi-Agent Conflict",
      impact: "Robots can't communicate in real time. Holding and welding robots should be using coordinated kinematics, not sequential loops — the mismatch causes misalignment.",
    },
    {
      label: "Vendor Lock-In",
      impact: "Powell pays for the solution but owns none of the software intelligence. The IP belongs to the integrator. We have zero recalibration autonomy.",
    },
    {
      label: "Capacity Choke",
      impact: "Every minor adjustment requires an outside contractor. With a $400M+ data center mega-order on the line, that delay is not acceptable.",
    },
  ];

  return (
    <div className="w-full h-full flex flex-col px-20 py-16">
      <SlideHeader tag="Third Parties" slide="02 / 09" />
      <h2
        className="text-5xl font-semibold leading-tight mb-4 max-w-2xl"
        style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}
      >
        Third-party automation fails our business model by design.
      </h2>
      <p className="text-base mb-12 max-w-xl" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
        "Sequential Loops" to "Coordinated Kinematics"
      </p>

      <div className="grid grid-cols-2 gap-5 flex-1">
        {failures.map((f) => (
          <div
            key={f.label}
            className="p-7 rounded-sm flex gap-5"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
          >
            <AlertTriangle size={18} className="flex-shrink-0 mt-1" style={{ color: "var(--accent)" }} />
            <div>
              <h3
                className="text-lg font-semibold mb-2"
                style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}
              >
                {f.label}
              </h3>
              <p className="text-sm leading-relaxed" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
                {f.impact}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div
        className="mt-5 p-5 flex items-center gap-4 rounded-sm"
        style={{ background: "rgba(196,150,58,0.07)", border: "1px solid rgba(196,150,58,0.2)" }}
      >
        <ArrowRight size={14} style={{ color: "var(--accent)" }} className="flex-shrink-0" />
        <p className="text-sm" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--foreground)" }}>
          Robots that think together, not one after another.
        </p>
      </div>
    </div>
  );
}

// ─── Slide 3: Philosophy — Force Multiplier, Not Job Eliminator ────────────────
function PhilosophySlide() {
  return (
    <div className="w-full h-full flex px-20 py-16 gap-16">
      <div className="flex-1 flex flex-col">
        <SlideHeader tag="Our Philosophy" slide="03 / 09" />
        <h2
          className="text-5xl font-semibold leading-tight mb-8"
          style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}
        >
          We're not here to replace people. We're here to make one person do the work of ten.
        </h2>
        <p className="text-base leading-relaxed mb-10 max-w-lg" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
          Powell has 75+ years of culture built on protecting its people. That's not inertia — that's identity, and any initiative that doesn't account for it from day one is dead on arrival.
        </p>
        <p className="text-base leading-relaxed mb-12 max-w-lg" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
          This proposal is a <strong style={{ color: "var(--foreground)" }}>force multiplier</strong>, not a workforce reducer. Skilled welders stop doing repetitive tasks and move to the complex, custom work only they can do. The robot handles the repetition. The human handles the craft.
        </p>
        <div className="flex flex-col gap-4">
          {[
            { icon: Shield, text: "No disruption to current floors or active orders" },
            { icon: Users, text: "High-skill welders redirected to higher-value work" },
            { icon: Zap, text: "One trained operator oversees multiple robot cells" },
            { icon: Target, text: "POC first, no disruptions to current factories" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-4">
              <div className="w-8 h-8 flex items-center justify-center rounded-sm flex-shrink-0" style={{ background: "rgba(196,150,58,0.1)" }}>
                <Icon size={15} style={{ color: "var(--accent)" }} />
              </div>
              <p className="text-sm" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--foreground)" }}>{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pull quote */}
      <div className="w-72 flex-shrink-0 flex flex-col gap-6">
        <div
          className="flex-1 rounded-sm p-8 flex flex-col justify-between"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <div>
            <div className="text-4xl mb-6" style={{ color: "var(--accent)", fontFamily: "Playfair Display, serif", lineHeight: 1 }}>"</div>
            <p className="text-base italic leading-relaxed" style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}>
              We don't need to reinvent the arm. We need to own the handshake. By building the software internally, we ensure the robots adapt to our engineering.
            </p>
          </div>
          <p className="text-xs mt-8 tracking-widest uppercase" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
            Core thesis
          </p>
        </div>
        <div
          className="rounded-sm p-6"
          style={{ background: "rgba(196,150,58,0.08)", border: "1px solid rgba(196,150,58,0.2)" }}
        >
          <p className="text-xs tracking-widest uppercase mb-2" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--accent)" }}>
            Culture First
          </p>
          <p className="text-sm leading-relaxed" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--foreground)" }}>
            "Respect the culture first. Any innovation effort has to account for this from day one. Powell's 75+ years isn't inertia — it's identity."
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Slide 4: The Hybrid Model ─────────────────────────────────────────────────
function HybridModelSlide() {
  return (
    <div className="w-full h-full flex flex-col px-20 py-16">
      <SlideHeader tag="The Hybrid Model" slide="04 / 09" />
      <h2
        className="text-5xl font-semibold leading-tight mb-4"
        style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}
      >
        Buy the Muscle. Build the Brains.
      </h2>
      <p className="text-base mb-12 max-w-xl" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
        We avoid the enormous R&D cost of building robotics hardware while keeping 100% control over the software intelligence that defines our unique manufacturing process.
      </p>

      <div className="flex gap-px flex-1" style={{ background: "var(--border)" }}>
        {/* Buy the Muscle */}
        <div className="flex-1 flex flex-col p-10" style={{ background: "var(--background)" }}>
          <p className="text-xs tracking-[0.22em] uppercase mb-6" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
            Purchase from ABB / FANUC
          </p>
          <h3 className="text-3xl font-semibold mb-6" style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}>
            The Muscle
          </h3>
          <p className="text-sm leading-relaxed mb-8" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
            Bare-metal heavy-payload articulated arms from proven industrial suppliers. World-class hardware at commodity pricing — no proprietary black boxes.
          </p>
          <div className="flex flex-col gap-3 mt-auto">
            {[
              "$70K–$120K per heavy-payload arm",
              "80,000+ hours certified uptime",
              "No R&D risk — proven hardware",
              "Commodity pricing scales down over time",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle size={13} style={{ color: "var(--accent)" }} className="flex-shrink-0" />
                <span className="text-sm" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Build the Brains */}
        <div className="flex-1 flex flex-col p-10" style={{ background: "var(--card)" }}>
          <p className="text-xs tracking-[0.22em] uppercase mb-6" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--accent)" }}>
            Built internally — Powell owns the IP
          </p>
          <h3 className="text-3xl font-semibold mb-6" style={{ fontFamily: "Playfair Display, serif", color: "var(--accent)" }}>
            The Brains & Hands
          </h3>
          <p className="text-sm leading-relaxed mb-8" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
            Proprietary control software and custom end-effectors (grippers). Built by our internal team on ROS 2 — an open-architecture standard Powell will fully own and can recalibrate at will.
          </p>
          <div className="flex flex-col gap-3 mt-auto">
            {[
              "ROS 2 open-architecture (no vendor lock-in)",
              "Instant recalibration as switchgear designs change",
              "Custom grippers designed for our exact parts",
              "IP is Powell's — forever",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle size={13} style={{ color: "var(--accent)" }} className="flex-shrink-0" />
                <span className="text-sm" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* The advantage */}
        <div className="w-56 flex flex-col p-8" style={{ background: "var(--secondary)" }}>
          <p className="text-xs tracking-widest uppercase mb-6" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
            The Result
          </p>
          <div className="flex flex-col gap-6 mt-auto">
            {[
              { val: "100%", label: "IP Ownership" },
              { val: "$0", label: "Software cost to scale globally" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-semibold" style={{ fontFamily: "Playfair Display, serif", color: "var(--accent)" }}>{s.val}</p>
                <p className="text-xs uppercase tracking-widest mt-1" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Slide 5: Technical Solution ───────────────────────────────────────────────
function TechnicalSlide() {
  const capabilities = [
    {
      number: "01",
      title: "Unified Brain (MoveIt 2)",
      body: "Treats multiple robots as a single kinematic system. Robot A and Robot B don't move independently — they execute a single coordinated plan. This directly solves the hold-and-weld failure from the pilot.",
    },
    {
      number: "02",
      title: "Force-Torque Feedback (Micro-Adjustments)",
      body: "Sensors in the robots' wrists let them \"feel\" in real time. If the holding robot senses a part shift, the welding robot dynamically adjusts its path in milliseconds — no human intervention required.",
    },
    {
      number: "03",
      title: "3D Machine Vision",
      body: "Spatial awareness identifies variance in custom-engineered steel parts and corrects robot paths without stopping the line. This is how we handle engineered-to-order variance at scale.",
    },
  ];

  return (
    <div className="w-full h-full flex flex-col px-20 py-16">
      <SlideHeader tag="The Technical Solution" slide="05 / 09" />
      <h2
        className="text-5xl font-semibold leading-tight mb-4 max-w-2xl"
        style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}
      >
        Event-driven choreography.
      </h2>
      <p className="text-base mb-12 max-w-xl" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
        Robots need shared awareness for proper coordination. ROS 2 replaces timers with real-time sensor events — robots that react to each other, not just to a clock.
      </p>

      <div className="grid grid-cols-3 gap-6 flex-1">
        {capabilities.map((c) => (
          <div
            key={c.number}
            className="flex flex-col p-8 rounded-sm"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
          >
            <span className="text-xs tracking-[0.2em] mb-6" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--accent)" }}>
              {c.number}
            </span>
            <h3
              className="text-xl font-semibold mb-4 leading-snug"
              style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}
            >
              {c.title}
            </h3>
            <p className="text-sm leading-relaxed flex-1" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
              {c.body}
            </p>
          </div>
        ))}
      </div>

      <div
        className="mt-5 p-5 flex items-center gap-4 rounded-sm"
        style={{ background: "rgba(196,150,58,0.07)", border: "1px solid rgba(196,150,58,0.2)" }}
      >
        <TrendingUp size={14} style={{ color: "var(--accent)" }} className="flex-shrink-0" />
        <p className="text-sm" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--foreground)" }}>
          Technical advantage: this system replicates the human ability to hold and weld simultaneously, but with the precision and repeatability of industrial automation — a capability no off-the-shelf integrator has been able to deliver for engineered-to-order manufacturing.
        </p>
      </div>
    </div>
  );
}

// ─── Slide 6: Simulation Environment ───────────────────────────────────────────
function SimulationSlide() {
  return (
    <div className="w-full h-full flex flex-col px-20 py-16">
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .sim-weld-travel { animation: simWeldTravel 9s linear infinite; }
          .sim-weld-travel-half { animation: simWeldTravelHalf 9s linear infinite; }
          .sim-bead { animation: simBead 9s linear infinite; }
          .sim-flicker { animation: simFlicker 0.36s steps(3) infinite; }
          .sim-spark { animation: simSpark 0.7s ease-out infinite; }
          .sim-led { animation: simBlink 1.6s steps(1) infinite; }
          .sim-sway-l { transform-box: fill-box; transform-origin: 50% 92%; animation: simSwayL 5s ease-in-out infinite alternate; }
          .sim-sway-r { transform-box: fill-box; transform-origin: 50% 92%; animation: simSwayR 5.6s ease-in-out infinite alternate; }
          .sim-sync-arc { animation: simDash 3s linear infinite; }
          .sim-pulse-dot { animation: simPulse 1.8s ease-in-out infinite; }
          .sim-progress-fill { animation: simProgress 9s linear infinite; }
        }
        @keyframes simWeldTravel { from { transform: translateY(0); } to { transform: translateY(167px); } }
        @keyframes simWeldTravelHalf { from { transform: translateY(0); } to { transform: translateY(83.5px); } }
        @keyframes simBead { from { stroke-dashoffset: 167; } to { stroke-dashoffset: 0; } }
        @keyframes simFlicker {
          0% { opacity: 1; transform: scale(1); }
          33% { opacity: 0.75; transform: scale(0.92); }
          66% { opacity: 0.9; transform: scale(1.06); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes simSpark {
          0% { transform: translate(0, 0); opacity: 1; }
          100% { transform: translate(var(--sx), var(--sy)); opacity: 0; }
        }
        @keyframes simBlink { 0%, 55% { opacity: 1; } 56%, 100% { opacity: 0.15; } }
        @keyframes simSwayL { from { transform: rotate(-0.3deg); } to { transform: rotate(0.3deg); } }
        @keyframes simSwayR { from { transform: rotate(0.3deg); } to { transform: rotate(-0.3deg); } }
        @keyframes simDash { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -36; } }
        @keyframes simPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
        @keyframes simProgress { from { width: 0%; } to { width: 100%; } }
      `}</style>

      <SlideHeader tag="Simulation Preview" slide="06 / 09" />
      <h2
        className="text-5xl font-semibold leading-tight mb-3 max-w-3xl"
        style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}
      >
        The hold-and-weld cell, simulated.
      </h2>
      <p className="text-base mb-6 max-w-2xl" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
        The coordination scenario the POC will prove: R1 and R2 hold two sheets in alignment while W1 lays the weld
        bead — all three arms driven by one coordinated kinematic plan.
      </p>

      <div className="flex gap-6 flex-1 min-h-0">
        {/* Simulation scene */}
        <div
          className="flex-1 rounded-sm overflow-hidden relative"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <svg viewBox="0 0 1000 560" className="absolute inset-0 w-full h-full" style={{ overflow: "visible" }} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Animated simulation of two holding robots and one welding robot joining two metal sheets">
            <defs>
              <linearGradient id="simWall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#161C1E" />
                <stop offset="100%" stopColor="#1B2224" />
              </linearGradient>
              <linearGradient id="simFloor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#242E30" />
                <stop offset="100%" stopColor="#192022" />
              </linearGradient>
              <linearGradient id="simSheetL" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#5C6769" />
                <stop offset="55%" stopColor="#4B5658" />
                <stop offset="100%" stopColor="#3F494B" />
              </linearGradient>
              <linearGradient id="simSheetR" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#535E60" />
                <stop offset="55%" stopColor="#444F51" />
                <stop offset="100%" stopColor="#394446" />
              </linearGradient>
              <radialGradient id="simLampGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#F4F4F2" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#F4F4F2" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="simWeldGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#FFD9A0" stopOpacity="0.95" />
                <stop offset="35%" stopColor="#FF9E3D" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
              </radialGradient>
              <pattern id="simHazard" width="18" height="10" patternUnits="userSpaceOnUse" patternTransform="skewX(-30)">
                <rect width="18" height="10" fill="#1A1F21" />
                <rect width="9" height="10" fill="#A8913C" />
              </pattern>
              <filter id="simBlur" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="3" />
              </filter>
            </defs>

            {/* ── Backdrop: wall (bleeds past the viewBox so the card is filled edge to edge) ── */}
            <rect x="-170" y="0" width="1340" height="382" fill="url(#simWall)" />

            {/* Roof trusses */}
            <g stroke="rgba(244,244,242,0.07)" strokeWidth="1.5">
              <line x1="-170" y1="16" x2="1170" y2="16" />
              <line x1="-170" y1="58" x2="1170" y2="58" />
              {Array.from({ length: 21 }, (_, i) => i * 66 - 170).map((x) => (
                <g key={x}>
                  <line x1={x} y1="58" x2={x + 33} y2="16" />
                  <line x1={x + 33} y1="16" x2={x + 66} y2="58" />
                  <line x1={x + 33} y1="16" x2={x + 33} y2="58" />
                </g>
              ))}
            </g>

            {/* Steel column */}
            <g>
              <rect x="112" y="16" width="16" height="366" fill="#232C2E" stroke="#2E393B" strokeWidth="1" />
              <rect x="106" y="374" width="28" height="8" fill="#2A3436" />
              <line x1="120" y1="30" x2="120" y2="370" stroke="rgba(244,244,242,0.05)" strokeWidth="2" />
            </g>

            {/* Hanging bay lights */}
            {[310, 500, 690].map((x) => (
              <g key={x}>
                <line x1={x} y1="58" x2={x} y2="88" stroke="#2A3436" strokeWidth="2" />
                <path d={`M ${x - 16} 98 L ${x + 16} 98 L ${x + 9} 86 L ${x - 9} 86 Z`} fill="#2C3638" />
                <ellipse cx={x} cy="104" rx="42" ry="11" fill="url(#simLampGlow)" />
                <line x1={x - 14} y1="98" x2={x + 14} y2="98" stroke="#F4F4F2" strokeOpacity="0.25" strokeWidth="1.5" />
              </g>
            ))}

            {/* Control cabinet */}
            <g>
              <rect x="848" y="242" width="90" height="122" fill="#20282A" stroke="rgba(244,244,242,0.12)" strokeWidth="1" rx="2" />
              <line x1="893" y1="242" x2="893" y2="364" stroke="rgba(244,244,242,0.08)" strokeWidth="1" />
              <rect x="858" y="270" width="26" height="16" fill="#161C1E" stroke="rgba(244,244,242,0.1)" strokeWidth="0.8" />
              <rect x="902" y="270" width="26" height="34" fill="#161C1E" stroke="rgba(244,244,242,0.1)" strokeWidth="0.8" />
              <circle className="sim-led" cx="862" cy="256" r="2.5" fill="var(--accent)" />
              <circle className="sim-led" cx="872" cy="256" r="2.5" fill="var(--accent)" style={{ animationDelay: "0.5s" }} />
              <circle className="sim-led" cx="882" cy="256" r="2.5" fill="#96A39C" style={{ animationDelay: "1.1s" }} />
            </g>

            {/* Safety fence posts */}
            <g stroke="rgba(244,244,242,0.1)" strokeWidth="2">
              <line x1="28" y1="300" x2="28" y2="382" />
              <line x1="62" y1="300" x2="62" y2="382" />
              <line x1="20" y1="316" x2="70" y2="316" />
              <line x1="20" y1="348" x2="70" y2="348" />
              <line x1="938" y1="300" x2="938" y2="382" />
              <line x1="972" y1="300" x2="972" y2="382" />
              <line x1="930" y1="316" x2="980" y2="316" />
              <line x1="930" y1="348" x2="980" y2="348" />
            </g>

            {/* ── Floor ── */}
            <rect x="-170" y="382" width="1340" height="178" fill="url(#simFloor)" />
            <g stroke="rgba(244,244,242,0.05)" strokeWidth="1">
              {[398, 418, 442, 470, 502, 538].map((y) => (
                <line key={y} x1="-170" y1={y} x2="1170" y2={y} />
              ))}
              {[100, 200, 300, 400, 500, 600, 700, 800, 900].map((xh) => (
                <line key={xh} x1={xh} y1="382" x2={500 + (xh - 500) * 2.2} y2="560" />
              ))}
            </g>
            {/* Hazard stripe: cell boundary */}
            <rect x="140" y="524" width="720" height="10" fill="url(#simHazard)" opacity="0.5" />
            {/* Painted walkway line */}
            <line x1="-170" y1="548" x2="1170" y2="548" stroke="rgba(244,244,242,0.12)" strokeWidth="2" strokeDasharray="26 18" />

            {/* ── Coordinated-plan sync arc ── */}
            <path
              className="sim-sync-arc"
              d="M 205 400 C 300 150, 700 150, 795 400"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.35"
              strokeWidth="1.5"
              strokeDasharray="4 8"
            />

            {/* ── Holding robot R1 (left) ── */}
            <g>
              <rect x="150" y="486" width="110" height="12" rx="2" fill="#2B3436" stroke="#3A4547" strokeWidth="1" />
              {[162, 190, 220, 248].map((x) => (
                <circle key={x} cx={x} cy="492" r="2.2" fill="#1A2022" />
              ))}
              <rect x="183" y="440" width="44" height="48" rx="3" fill="#333E40" stroke="#465254" strokeWidth="1" />
              <g className="sim-sway-l">
                <line x1="205" y1="440" x2="272" y2="318" stroke="#3A4547" strokeWidth="26" strokeLinecap="round" />
                <line x1="208" y1="434" x2="273" y2="320" stroke="#4A5759" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
                <line x1="272" y1="318" x2="368" y2="264" stroke="#3A4547" strokeWidth="18" strokeLinecap="round" />
                <line x1="274" y1="314" x2="366" y2="262" stroke="#4A5759" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
                <circle cx="272" cy="318" r="14" fill="#333E40" stroke="#4A5759" strokeWidth="1.5" />
                <circle cx="272" cy="318" r="8" fill="none" stroke="var(--accent)" strokeOpacity="0.6" strokeWidth="1.5" />
                <circle cx="368" cy="264" r="10" fill="#333E40" stroke="#4A5759" strokeWidth="1.5" />
                <circle cx="368" cy="264" r="5" fill="none" stroke="var(--accent)" strokeOpacity="0.6" strokeWidth="1.2" />
              </g>
              <circle cx="205" cy="440" r="18" fill="#333E40" stroke="#4A5759" strokeWidth="1.5" />
              <circle cx="205" cy="440" r="11" fill="none" stroke="var(--accent)" strokeOpacity="0.6" strokeWidth="1.5" />
            </g>

            {/* ── Holding robot R2 (right, mirrored) ── */}
            <g>
              <rect x="740" y="486" width="110" height="12" rx="2" fill="#2B3436" stroke="#3A4547" strokeWidth="1" />
              {[752, 780, 810, 838].map((x) => (
                <circle key={x} cx={x} cy="492" r="2.2" fill="#1A2022" />
              ))}
              <rect x="773" y="440" width="44" height="48" rx="3" fill="#333E40" stroke="#465254" strokeWidth="1" />
              <g className="sim-sway-r">
                <line x1="795" y1="440" x2="728" y2="318" stroke="#3A4547" strokeWidth="26" strokeLinecap="round" />
                <line x1="792" y1="434" x2="727" y2="320" stroke="#4A5759" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
                <line x1="728" y1="318" x2="632" y2="264" stroke="#3A4547" strokeWidth="18" strokeLinecap="round" />
                <line x1="726" y1="314" x2="634" y2="262" stroke="#4A5759" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
                <circle cx="728" cy="318" r="14" fill="#333E40" stroke="#4A5759" strokeWidth="1.5" />
                <circle cx="728" cy="318" r="8" fill="none" stroke="var(--accent)" strokeOpacity="0.6" strokeWidth="1.5" />
                <circle cx="632" cy="264" r="10" fill="#333E40" stroke="#4A5759" strokeWidth="1.5" />
                <circle cx="632" cy="264" r="5" fill="none" stroke="var(--accent)" strokeOpacity="0.6" strokeWidth="1.2" />
              </g>
              <circle cx="795" cy="440" r="18" fill="#333E40" stroke="#4A5759" strokeWidth="1.5" />
              <circle cx="795" cy="440" r="11" fill="none" stroke="var(--accent)" strokeOpacity="0.6" strokeWidth="1.5" />
            </g>

            {/* ── Metal sheets ── */}
            <g>
              <polygon points="358,252 500,246 500,428 358,448" fill="url(#simSheetL)" />
              <line x1="358" y1="252" x2="500" y2="246" stroke="#9AA5A6" strokeWidth="2" />
              <line x1="358" y1="252" x2="358" y2="448" stroke="#7D8A8C" strokeWidth="1.2" />
              <polygon points="500,246 642,252 642,448 500,428" fill="url(#simSheetR)" />
              <line x1="500" y1="246" x2="642" y2="252" stroke="#8E999A" strokeWidth="2" />
              <line x1="642" y1="252" x2="642" y2="448" stroke="#727F81" strokeWidth="1.2" />
              {/* brushed-steel streaks */}
              <g stroke="rgba(244,244,242,0.06)" strokeWidth="1">
                <line x1="380" y1="280" x2="380" y2="430" />
                <line x1="424" y1="272" x2="424" y2="432" />
                <line x1="466" y1="264" x2="466" y2="428" />
                <line x1="534" y1="264" x2="534" y2="428" />
                <line x1="576" y1="272" x2="576" y2="432" />
                <line x1="620" y1="280" x2="620" y2="430" />
              </g>
              {/* seam gap */}
              <line x1="500" y1="246" x2="500" y2="428" stroke="#141A1C" strokeWidth="2.5" />
            </g>

            {/* ── Gripper fingers clamping sheet edges ── */}
            <g>
              <line x1="368" y1="264" x2="386" y2="256" stroke="#333E40" strokeWidth="12" strokeLinecap="round" />
              <rect x="384" y="240" width="22" height="6" rx="2" fill="#2B3436" stroke="#4A5759" strokeWidth="1" />
              <rect x="384" y="256" width="22" height="6" rx="2" fill="#2B3436" stroke="#4A5759" strokeWidth="1" />
              <line x1="632" y1="264" x2="614" y2="256" stroke="#333E40" strokeWidth="12" strokeLinecap="round" />
              <rect x="594" y="240" width="22" height="6" rx="2" fill="#2B3436" stroke="#4A5759" strokeWidth="1" />
              <rect x="594" y="256" width="22" height="6" rx="2" fill="#2B3436" stroke="#4A5759" strokeWidth="1" />
            </g>

            {/* ── Weld bead (grows along seam, in sync with torch) ── */}
            <path className="sim-bead" d="M 500 253 L 500 420" fill="none" stroke="#FFB45C" strokeWidth="3.5" strokeDasharray="167" strokeDashoffset="167" strokeLinecap="round" />
            <path className="sim-bead" d="M 500 253 L 500 420" fill="none" stroke="#FFE9C8" strokeWidth="1.2" strokeDasharray="167" strokeDashoffset="167" strokeLinecap="round" />

            {/* ── Welding robot W1: ceiling gantry ── */}
            <g>
              <rect x="350" y="40" width="8" height="26" fill="#2A3436" />
              <rect x="642" y="40" width="8" height="26" fill="#2A3436" />
              <rect x="330" y="64" width="340" height="12" rx="2" fill="#262F31" stroke="#3A4547" strokeWidth="1" />
              <rect x="564" y="58" width="52" height="24" rx="3" fill="#333E40" stroke="#4A5759" strokeWidth="1.5" />
              <circle cx="590" cy="70" r="5" fill="none" stroke="var(--accent)" strokeOpacity="0.6" strokeWidth="1.5" />
              {/* telescoping Z-axis, offset right of the seam so the rod never covers the weld bead */}
              <rect x="580" y="82" width="20" height="118" rx="2" fill="#2C3638" stroke="#3A4547" strokeWidth="1" />
              <g className="sim-weld-travel-half">
                <rect x="583" y="96" width="14" height="130" rx="2" fill="#333E40" stroke="#424E50" strokeWidth="1" />
              </g>
              <g className="sim-weld-travel">
                <rect x="586" y="140" width="8" height="78" rx="1.5" fill="#3A4547" stroke="#4A5759" strokeWidth="1" />
                <rect x="556" y="216" width="44" height="20" rx="3" fill="#333E40" stroke="#4A5759" strokeWidth="1.5" />
                <circle cx="558" cy="234" r="7" fill="#2B3436" stroke="var(--accent)" strokeOpacity="0.6" strokeWidth="1.5" />
                <line x1="558" y1="234" x2="508" y2="249" stroke="#323C3E" strokeWidth="7" strokeLinecap="round" />
                <line x1="508" y1="249" x2="501" y2="253" stroke="#9A7350" strokeWidth="3.5" strokeLinecap="round" />
                {/* weld effects at torch tip */}
                <g className="sim-flicker" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                  <circle cx="500" cy="253" r="16" fill="url(#simWeldGlow)" filter="url(#simBlur)" />
                  <circle cx="500" cy="253" r="3.5" fill="#FFFFFF" />
                </g>
                {[
                  { sx: "-14px", sy: "10px", d: "0s" },
                  { sx: "12px", sy: "13px", d: "0.12s" },
                  { sx: "-9px", sy: "16px", d: "0.28s" },
                  { sx: "16px", sy: "5px", d: "0.4s" },
                  { sx: "-16px", sy: "-3px", d: "0.52s" },
                  { sx: "7px", sy: "18px", d: "0.6s" },
                  { sx: "-5px", sy: "-12px", d: "0.34s" },
                ].map((s, i) => (
                  <circle
                    key={i}
                    className="sim-spark"
                    cx="500"
                    cy="253"
                    r="1.6"
                    fill="#FFC46A"
                    style={{ "--sx": s.sx, "--sy": s.sy, animationDelay: s.d } as React.CSSProperties}
                  />
                ))}
              </g>
            </g>

            {/* ── Labels / HUD ── */}
            <g fontFamily="DM Sans, sans-serif" fontSize="11" letterSpacing="2.2" fill="var(--muted-foreground)">
              <text x="96" y="176">R1 — HOLD</text>
              <line x1="150" y1="184" x2="242" y2="308" stroke="var(--muted-foreground)" strokeOpacity="0.4" strokeWidth="1" />
              <text x="828" y="176" textAnchor="end">R2 — HOLD</text>
              <line x1="850" y1="184" x2="758" y2="308" stroke="var(--muted-foreground)" strokeOpacity="0.4" strokeWidth="1" />
              <text x="704" y="52">W1 — WELD</text>
              <line x1="700" y1="56" x2="620" y2="68" stroke="var(--muted-foreground)" strokeOpacity="0.4" strokeWidth="1" />
              <text x="548" y="474">SEAM</text>
              <line x1="542" y1="470" x2="504" y2="432" stroke="var(--muted-foreground)" strokeOpacity="0.4" strokeWidth="1" />
              <text x="500" y="176" textAnchor="middle" fill="var(--accent)" fillOpacity="0.85" fontSize="10" letterSpacing="2.6">
                COORDINATED PLAN · 250 HZ SYNC
              </text>
            </g>
          </svg>
        </div>

        {/* Telemetry sidebar */}
        <div className="w-64 flex-shrink-0 flex flex-col gap-3">
          <div className="p-5 rounded-sm" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <p className="text-xs tracking-widest uppercase mb-2" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
              Sync Status
            </p>
            <div className="flex items-center gap-2.5">
              <span className="sim-pulse-dot w-2 h-2 rounded-full flex-shrink-0" style={{ background: "var(--accent)" }} />
              <p className="text-sm font-medium" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--foreground)" }}>
                LOCKED
              </p>
            </div>
            <p className="text-xs mt-1.5 leading-relaxed" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
              Single kinematic plan — MoveIt 2
            </p>
          </div>

          <div className="p-5 rounded-sm" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <p className="text-xs tracking-widest uppercase mb-2" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
              R1 / R2 Force-Torque
            </p>
            <p className="text-sm font-medium" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--accent)" }}>
              12.4 N drift
            </p>
            <p className="text-xs mt-1.5 leading-relaxed" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
              Corrected in 3 ms — hands-off
            </p>
          </div>

          <div className="p-5 rounded-sm" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <p className="text-xs tracking-widest uppercase mb-3" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
              Weld Progress
            </p>
            <div className="h-1 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
              <div className="sim-progress-fill h-full rounded-full" style={{ background: "var(--accent)", width: "0%" }} />
            </div>
            <p className="text-xs mt-2.5 leading-relaxed" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
              Seam A-01 · torch tracking nominal
            </p>
          </div>

          <div className="p-5 rounded-sm" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <p className="text-xs tracking-widest uppercase mb-2" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
              Vision
            </p>
            <p className="text-sm font-medium" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--accent)" }}>
              3D scan: +0.8 mm variance
            </p>
            <p className="text-xs mt-1.5 leading-relaxed" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
              Path auto-corrected mid-run
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Slide 7: Not a Solo Pitch ──────────────────────────────────────────────────
function CapitalSlide() {
  return (
    <div className="w-full h-full flex px-20 py-16 gap-14">
      <div className="flex-1 flex flex-col">
        <SlideHeader tag="Not a Solo Pitch" slide="07 / 09" />
        <h2
          className="text-5xl font-semibold leading-tight mb-6"
          style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}
        >
          I'm not alone in seeing this.
        </h2>
        <p className="text-base leading-relaxed mb-8 max-w-lg" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
          This isn't one intern's idea. Others across the floor and the mentorship chain have flagged the same coordination gap independently. A pattern multiple people already see is much harder to dismiss than one person's enthusiasm.
        </p>
        <p className="text-base leading-relaxed mb-12 max-w-lg" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
          Powell operates like a family, and this proposal is built with that in mind. There's a clear <strong style={{ color: "var(--foreground)" }}>continuity plan</strong>: a mentor who knows the full technical picture and can carry it forward if I step away to finish school. I hand off, I graduate, I come back — the effort survives my absence.
        </p>

        <div className="flex flex-col gap-4">
          {[
            { icon: Users, text: "Others on the floor and in the mentorship chain see the same pattern" },
            { icon: Shield, text: "Named mentor ready to carry the initiative if I step away" },
            { icon: GraduationCap, text: "Explicit plan: I hand off, I graduate, I come back" },
            { icon: Target, text: "Homegrown talent Powell is investing in, not an outsider pushing change" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-4">
              <div className="w-8 h-8 flex items-center justify-center rounded-sm flex-shrink-0" style={{ background: "rgba(0,177,85,0.1)" }}>
                <Icon size={15} style={{ color: "var(--accent)" }} />
              </div>
              <p className="text-sm" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--foreground)" }}>{text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="w-72 flex-shrink-0 flex flex-col gap-6">
        <div
          className="flex-1 rounded-sm p-8 flex flex-col justify-between"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <div>
            <div className="text-4xl mb-6" style={{ color: "var(--accent)", fontFamily: "Playfair Display, serif", lineHeight: 1 }}>"</div>
            <p className="text-base italic leading-relaxed" style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}>
              This is a shared observation, not a personal pitch — and it's built to outlast any one person's schedule.
            </p>
          </div>
          <p className="text-xs mt-8 tracking-widest uppercase" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
            The pattern
          </p>
        </div>
        <div
          className="rounded-sm p-6"
          style={{ background: "rgba(0,177,85,0.08)", border: "1px solid rgba(0,177,85,0.2)" }}
        >
          <p className="text-xs tracking-widest uppercase mb-2" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--accent)" }}>
            Continuity, Not a Gamble
          </p>
          <p className="text-sm leading-relaxed" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--foreground)" }}>
            This isn't a bet on one person finishing what they start. It's a pattern multiple people already see, with a hand-off plan that protects it either way.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Slide 7: Roadmap ──────────────────────────────────────────────────────────
function RoadmapSlide() {
  const phases = [
    {
      label: "Months 1–3",
      name: "90-Day Audit & Research",
      color: "var(--accent)",
      items: [
        "Audit pilot plant third-party bottlenecks",
        "Research possible applications",
        "Define exact milestones for discovery phase",
        "Establish continuity plan",
      ],
    },
    {
      label: "Months 4–12",
      name: "Proof of Concept (Applications Chosen)",
      color: "#7EC8B0",
      items: [
        "Build prototype cell",
        "Develop ROS 2 coordination logic",
        "One station. Prove hold-and-weld coordination end-to-end.",
        "Validate with internal team — no outside contractors",
        "Train internal team on the open-architecture system",
        "Document playbook for next-phase scale-up",
      ],
    },
  ];

  return (
    <div className="w-full h-full flex flex-col px-20 py-16">
      <SlideHeader tag="12-Month Roadmap" slide="08 / 09" />
      <h2
        className="text-5xl font-semibold leading-tight mb-4"
        style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}
      >
        One station. Proven out. Then scale.
      </h2>
      <p className="text-base mb-10 max-w-xl" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
        Risk-mitigated approach. Milestones are explicit — vague timelines kill credibility. No big-bang rollout, no retrofitting culture.
      </p>

      <div className="flex gap-0 mb-8 rounded-sm overflow-hidden" style={{ height: "5px" }}>
        {phases.map((p) => <div key={p.name} className="flex-1" style={{ background: p.color }} />)}
      </div>

      <div className="grid grid-cols-2 gap-5 flex-1">
        {phases.map((p) => (
          <div
            key={p.name}
            className="flex flex-col p-8 rounded-sm"
            style={{ background: "var(--card)", border: "1px solid var(--border)", borderTop: `2px solid ${p.color}` }}
          >
            <div className="mb-5">
              <p className="text-xs tracking-widest uppercase mb-1" style={{ fontFamily: "DM Sans, sans-serif", color: p.color }}>
                {p.label}
              </p>
              <h3 className="text-xl font-semibold leading-snug" style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}>
                {p.name}
              </h3>
            </div>
            <ul className="flex flex-col gap-3 flex-1">
              {p.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: p.color }} />
                  <span className="text-sm leading-relaxed" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Slide 8: The Ask + Stakeholders ──────────────────────────────────────────
function AskSlide() {
  return (
    <div className="w-full h-full flex px-20 py-16 gap-14">
      <div className="flex-1 flex flex-col">
        <SlideHeader tag="The Ask & Alignment" slide="09 / 09" />
        <h2
          className="text-5xl font-semibold leading-tight mb-8"
          style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}
        >
          Small team. No disruption.
        </h2>
        <div className="flex flex-col gap-4 flex-1">
          {[
            {
              label: "Phase 1 Approval",
              detail: "Greenlight the 90-day audit and research process for the small core team. Total Phase 1 cost is minimal. I'm willing to hold a follow-up meeting with you, Bryce, and anyone else who might have insight here, to get a better idea of applications.",
              owner: "CEO / Board",
            },
            {
              label: "Continuity Commitment",
              detail: "A named mentor and a handoff plan in place from day one. Leadership won't greenlight something new without project continuity. Plan: hand off → graduate → come back. Powell builds from within.",
              owner: "R&D",
            },
            {
              label: "Trust",
              detail: "I want to do this for the Powell family. I have no personal interest in this — I genuinely want to make an impact on this company, and to come back and join the Powell family for good.",
              owner: "Dhruv Bhambhani",
            },
          ].map((item, i) => (
            <div
              key={item.label}
              className="flex gap-5 p-6 rounded-sm items-start"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <span
                className="text-3xl font-semibold leading-none flex-shrink-0 w-6"
                style={{ fontFamily: "Playfair Display, serif", color: "var(--accent)", opacity: 0.4 }}
              >
                {i + 1}
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-base font-semibold" style={{ fontFamily: "Playfair Display, serif", color: "var(--foreground)" }}>
                    {item.label}
                  </h4>
                  <span
                    className="text-xs px-2.5 py-0.5 rounded-full ml-4 flex-shrink-0"
                    style={{ fontFamily: "DM Sans, sans-serif", background: "rgba(196,150,58,0.12)", color: "var(--accent)" }}
                  >
                    {item.owner}
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ fontFamily: "DM Sans, sans-serif", color: "var(--muted-foreground)" }}>
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// ─── Slide registry ────────────────────────────────────────────────────────────
const SLIDES = [
  { id: "cover", Component: CoverSlide },
  { id: "ohio", Component: OhioSlide },
  { id: "philosophy", Component: PhilosophySlide },
  { id: "hybrid", Component: HybridModelSlide },
  { id: "technical", Component: TechnicalSlide },
  { id: "simulation", Component: SimulationSlide },
  { id: "capital", Component: CapitalSlide },
  { id: "roadmap", Component: RoadmapSlide },
  { id: "ask", Component: AskSlide },
];

// ─── App shell ─────────────────────────────────────────────────────────────────
// Slides are laid out on a fixed canvas and scaled to fit the viewport, so the
// deck renders identically on any screen size instead of clipping on short ones.
const DESIGN_WIDTH = 1600;
const DESIGN_HEIGHT = 900;

function useFitScale() {
  const [scale, setScale] = useState(() =>
    Math.min(window.innerWidth / DESIGN_WIDTH, window.innerHeight / DESIGN_HEIGHT)
  );
  useEffect(() => {
    const update = () =>
      setScale(Math.min(window.innerWidth / DESIGN_WIDTH, window.innerHeight / DESIGN_HEIGHT));
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return scale;
}

export default function App() {
  const [current, setCurrent] = useState(() => {
    const p = new URLSearchParams(window.location.search).get("slide");
    const i = p ? parseInt(p, 10) : 0;
    return Number.isFinite(i) && i >= 0 && i < SLIDES.length ? i : 0;
  });
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [animating, setAnimating] = useState(false);

  const navigate = useCallback(
    (dir: "next" | "prev") => {
      if (animating) return;
      const next = dir === "next" ? current + 1 : current - 1;
      if (next < 0 || next >= SLIDES.length) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrent(next);
        setAnimating(false);
      }, 220);
    },
    [animating, current]
  );

  const goTo = useCallback(
    (i: number) => {
      if (i === current || animating) return;
      setDirection(i > current ? "next" : "prev");
      setAnimating(true);
      setTimeout(() => {
        setCurrent(i);
        setAnimating(false);
      }, 220);
    },
    [animating, current]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") navigate("next");
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") navigate("prev");
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [navigate]);

  const { Component: CurrentSlide } = SLIDES[current];
  const scale = useFitScale();

  return (
    <div
      className="w-full h-screen overflow-hidden flex items-center justify-center"
      style={{ background: "var(--background)" }}
    >
      <div
        className="overflow-hidden relative flex flex-col flex-shrink-0"
        style={{
          width: DESIGN_WIDTH,
          height: DESIGN_HEIGHT,
          transform: `scale(${scale})`,
          background: "var(--background)",
        }}
      >
      <div
        className="flex-1 relative"
        style={{
          opacity: animating ? 0 : 1,
          transform: animating
            ? `translateY(${direction === "next" ? "10px" : "-10px"})`
            : "translateY(0)",
          transition: "opacity 0.22s ease, transform 0.22s ease",
        }}
      >
        <CurrentSlide />
      </div>

      {/* Nav bar */}
      <div
        className="flex items-center justify-between px-20 py-4 flex-shrink-0"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <div className="flex items-center gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              style={{
                width: i === current ? "28px" : "6px",
                height: "6px",
                borderRadius: "3px",
                background: i === current ? "var(--accent)" : "var(--border)",
                border: "none",
                cursor: "pointer",
                padding: 0,
                transition: "all 0.25s ease",
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("prev")}
            disabled={current === 0}
            className="w-8 h-8 flex items-center justify-center rounded-sm transition-colors duration-150"
            style={{
              background: current === 0 ? "transparent" : "var(--card)",
              border: "1px solid var(--border)",
              color: current === 0 ? "var(--border)" : "var(--foreground)",
              cursor: current === 0 ? "not-allowed" : "pointer",
            }}
            aria-label="Previous slide"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            onClick={() => navigate("next")}
            disabled={current === SLIDES.length - 1}
            className="w-8 h-8 flex items-center justify-center rounded-sm transition-colors duration-150"
            style={{
              background: current === SLIDES.length - 1 ? "transparent" : "var(--card)",
              border: "1px solid var(--border)",
              color: current === SLIDES.length - 1 ? "var(--border)" : "var(--foreground)",
              cursor: current === SLIDES.length - 1 ? "not-allowed" : "pointer",
            }}
            aria-label="Next slide"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
