"use client";

import { useState, useRef, useEffect, CSSProperties } from "react";

const categories = [
  { id: 1, label: "Apartments",  count: "1,240 listings", img: "/bento1.svg" },
  { id: 2, label: "Houses",      count: "3,850 listings", img: "/bento2.svg" },
  { id: 3, label: "Short-let",   count: "620 listings",   img: "/bento3.svg" },
  { id: 4, label: "Duplexes",    count: "910 listings",   img: "/bento4.svg" },
  { id: 5, label: "Commercial",  count: "480 listings",   img: "/bento5.svg" },
  { id: 6, label: "Land",        count: "2,100 listings", img: "/bento6.svg" },
  { id: 7, label: "Condos",      count: "770 listings",   img: "/bento7.svg" },
  { id: 8, label: "Estates",     count: "390 listings",   img: "/bento8.svg" },
];

export default function ExplorePopular() {
  const [activeIdx, setActiveIdx]       = useState(0);
  const [isMobile, setIsMobile]         = useState(false);
  const [canScrollLeft, setCanScrollLeft]   = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  /* ── responsive detection ── */
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /* ── scroll shadow state ── */
  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();
    return () => el.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollBy = (dir: "left" | "right") =>
    scrollRef.current?.scrollBy({ left: dir === "left" ? -260 : 260, behavior: "smooth" });

  /* ── card sizes ── */
  const CARD_W_ACTIVE  = isMobile ? 160 : 200;
  const CARD_W_NORMAL  = isMobile ? 120 : 148;
  const CARD_H         = isMobile ? 190 : 230;

  return (
    <>
      {/* ── inject global styles for scrollbar hide + mobile tweaks ── */}
      <style>{`
        .ep-strip::-webkit-scrollbar { display: none; }
        .ep-strip { -ms-overflow-style: none; scrollbar-width: none; }
        @media (max-width: 640px) {
          .ep-header   { flex-direction: column !important; gap: 16px !important; }
          .ep-header-r { align-items: flex-start !important; text-align: left !important; }
          .ep-cta-content {
            margin-left: 0 !important;
            margin-right: 0 !important;
            padding: 40px 24px !important;
            max-width: 100% !important;
          }
          .ep-trust    { gap: 20px !important; }
          .ep-btns     { flex-direction: column !important; }
          .ep-btns button { width: 100% !important; justify-content: center !important; }
        }
      `}</style>

      <div style={{ fontFamily: "'Inter','DM Sans',sans-serif", background: "#F7F8FA" }}>

        {/* ══════════════════════════════════════════
            SECTION 1 — EXPLORE POPULAR CATEGORIES
        ══════════════════════════════════════════ */}
        <section style={{ padding: isMobile ? "40px 20px 32px" : "56px 48px 40px", maxWidth: 1280, margin: "0 auto" }}>

          {/* Header */}
          <div className="ep-header" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 32, gap: 16, flexWrap: "wrap" }}>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A7A4A", margin: "0 0 8px" }}>
                Browse by type
              </p>
              <h2 style={{ fontSize: "clamp(22px,4vw,36px)", fontWeight: 800, color: "#0D1B12", lineHeight: 1.18, margin: 0, letterSpacing: "-0.02em" }}>
                Explore Popular<br />Categories
              </h2>
            </div>

            <div className="ep-header-r" style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 14 }}>
              <p style={{ fontSize: 13.5, color: "#5A6B61", maxWidth: 260, textAlign: "right", lineHeight: 1.6, margin: 0 }}>
                Find exactly what you're looking for by browsing our most popular property types.
              </p>
              <HoverButton
                style={{
                  background: "linear-gradient(135deg,#1A7A4A 0%,#0F5C35 100%)",
                  color: "#fff", border: "none", borderRadius: 100,
                  padding: "10px 22px", fontSize: 13, fontWeight: 700,
                  cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
                  boxShadow: "0 4px 18px rgba(26,122,74,0.30)",
                  transition: "transform 0.15s,box-shadow 0.15s",
                }}
                hoverStyle={{ transform: "translateY(-1px)", boxShadow: "0 6px 24px rgba(26,122,74,0.42)" }}
              >
                <span>Discover More</span>
                <span style={{ fontSize: 16 }}>→</span>
              </HoverButton>
            </div>
          </div>

          {/* Cards strip */}
          <div style={{ position: "relative" }}>
            {/* Left arrow */}
            {canScrollLeft && !isMobile && (
              <ArrowBtn side="left" onClick={() => scrollBy("left")} />
            )}
            {/* Right arrow */}
            {canScrollRight && !isMobile && (
              <ArrowBtn side="right" onClick={() => scrollBy("right")} />
            )}

            <div
              ref={scrollRef}
              className="ep-strip"
              style={{ display: "flex", gap: isMobile ? 12 : 16, overflowX: "auto", paddingBottom: 8, cursor: "grab" }}
            >
              {categories.map((cat, i) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveIdx(i)}
                  style={{
                    flex: "0 0 auto",
                    width: i === activeIdx ? CARD_W_ACTIVE : CARD_W_NORMAL,
                    height: CARD_H,
                    borderRadius: isMobile ? 16 : 20,
                    border: "none",
                    cursor: "pointer",
                    position: "relative",
                    overflow: "hidden",
                    transition: "width 0.35s cubic-bezier(.4,0,.2,1), box-shadow 0.2s",
                    boxShadow: i === activeIdx
                      ? "0 12px 40px rgba(26,122,74,0.26),0 2px 8px rgba(0,0,0,0.10)"
                      : "0 2px 12px rgba(0,0,0,0.08)",
                    outline: "none",
                    padding: 0,
                  }}
                >
                  {/* BG image */}
                  <img
                    src={cat.img}
                    alt={cat.label}
                    style={{
                      position: "absolute", inset: 0, width: "100%", height: "100%",
                      objectFit: "cover",
                      filter: i === activeIdx ? "brightness(0.82)" : "brightness(0.62)",
                      transition: "filter 0.3s",
                    }}
                  />

                  {/* Active ring */}
                  {i === activeIdx && (
                    <span style={{
                      position: "absolute", inset: 0, borderRadius: "inherit",
                      border: "2.5px solid rgba(46,232,122,0.7)",
                      pointerEvents: "none",
                    }} />
                  )}

                  {/* Label */}
                  <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0,
                    padding: "36px 12px 12px",
                    background: "linear-gradient(to top,rgba(0,0,0,0.75) 0%,transparent 100%)",
                    textAlign: "left",
                  }}>
                    <p style={{ margin: 0, color: "#fff", fontWeight: 700, fontSize: isMobile ? 12 : 13.5, letterSpacing: "-0.01em" }}>
                      {cat.label}
                    </p>
                    <p style={{ margin: "2px 0 0", color: "rgba(255,255,255,0.70)", fontSize: isMobile ? 10 : 11, fontWeight: 500 }}>
                      {cat.count}
                    </p>
                  </div>

                  {/* Active badge */}
                  {i === activeIdx && (
                    <span style={{
                      position: "absolute", top: 10, right: 10,
                      background: "linear-gradient(135deg,#1A7A4A,#14B870)",
                      color: "#fff", fontSize: 9, fontWeight: 800,
                      padding: "3px 8px", borderRadius: 100,
                      letterSpacing: "0.06em", textTransform: "uppercase",
                    }}>
                      Active
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Mobile scroll hint dots */}
            {isMobile && (
              <div style={{ display: "flex", justifyContent: "center", gap: 5, marginTop: 16 }}>
                {categories.map((_, i) => (
                  <span key={i} style={{
                    width: i === activeIdx ? 18 : 6, height: 6,
                    borderRadius: 100,
                    background: i === activeIdx ? "#1A7A4A" : "#CBD5D0",
                    transition: "width 0.3s, background 0.3s",
                    display: "inline-block",
                  }} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ══════════════════════════════════════════
            SECTION 2 — CTA
        ══════════════════════════════════════════ */}
        <section style={{
          position: "relative",
          overflow: "hidden",
          minHeight: isMobile ? 480 : 440,
          display: "flex",
          alignItems: "center",
          justifyContent: isMobile ? "flex-start" : "flex-end",
        }}>
          {/* BG image */}
          <img src="/bento2.svg" alt="" aria-hidden style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", filter: "brightness(0.40)",
          }} />

          {/* Map-pattern overlay */}
          <img src="/map-pattern.svg" alt="" aria-hidden style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", opacity: 0.10, mixBlendMode: "screen",
          }} />

          {/* Gradient */}
          <div style={{
            position: "absolute", inset: 0,
            background: isMobile
              ? "linear-gradient(to bottom,rgba(0,0,0,0.30) 0%,rgba(0,20,10,0.70) 60%)"
              : "linear-gradient(120deg,rgba(0,0,0,0.50) 0%,rgba(0,30,15,0.35) 60%,transparent 100%)",
          }} />

          {/* Content */}
          <div
            className="ep-cta-content"
            style={{
              position: "relative",
              padding: isMobile ? "48px 24px 48px" : "64px 48px",
              maxWidth: 540,
              marginLeft: "auto",
              marginRight: isMobile ? "auto" : 80,
              width: "100%",
            }}
          >
            {/* Eyebrow */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(26,122,74,0.22)",
              border: "1px solid rgba(46,232,122,0.32)",
              borderRadius: 100, padding: "5px 14px 5px 10px", marginBottom: 20,
            }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#2EE87A", display: "inline-block" }} />
              <span style={{ color: "#A8F0C6", fontSize: 11.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                10,000+ active listings
              </span>
            </div>

            <h2 style={{
              fontSize: isMobile ? "clamp(26px,8vw,34px)" : "clamp(28px,4vw,46px)",
              fontWeight: 900, color: "#fff", lineHeight: 1.12,
              margin: "0 0 18px", letterSpacing: "-0.03em",
            }}>
              Ready to Find Your<br />
              <span style={{
                background: "linear-gradient(90deg,#2EE87A 0%,#14B870 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Dream Home?
              </span>
            </h2>

            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: isMobile ? 14 : 15, lineHeight: 1.65, margin: "0 0 32px", maxWidth: 380 }}>
              Join thousands of Nigerians using Haveno to discover, rent, and buy properties with absolute confidence.
            </p>

            {/* Buttons */}
            <div className="ep-btns" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <HoverButton
                style={{
                  background: "linear-gradient(135deg,#1A7A4A 0%,#0F5C35 100%)",
                  color: "#fff", border: "none", borderRadius: 100,
                  padding: "14px 32px", fontSize: 14, fontWeight: 800,
                  cursor: "pointer", boxShadow: "0 6px 28px rgba(26,122,74,0.45)",
                  letterSpacing: "0.01em", transition: "transform 0.15s,box-shadow 0.15s",
                }}
                hoverStyle={{ transform: "translateY(-2px)", boxShadow: "0 10px 36px rgba(26,122,74,0.55)" }}
              >
                Get Started Now
              </HoverButton>

              <HoverButton
                style={{
                  background: "rgba(255,255,255,0.10)", color: "#fff",
                  border: "1.5px solid rgba(255,255,255,0.25)", borderRadius: 100,
                  padding: "14px 28px", fontSize: 14, fontWeight: 700,
                  cursor: "pointer", backdropFilter: "blur(8px)",
                  letterSpacing: "0.01em", transition: "background 0.15s,border-color 0.15s",
                }}
                hoverStyle={{ background: "rgba(255,255,255,0.18)", borderColor: "rgba(255,255,255,0.5)" }}
              >
                Browse Listings →
              </HoverButton>
            </div>

            {/* Trust stats */}
            <div className="ep-trust" style={{ marginTop: 36, display: "flex", gap: 28, alignItems: "center", flexWrap: "wrap" }}>
              {[["10K+","Properties"],["₦0","Hidden fees"],["4.9★","User rating"]].map(([val, lab]) => (
                <div key={lab} style={{ textAlign: "left" }}>
                  <p style={{ margin: 0, color: "#2EE87A", fontWeight: 900, fontSize: isMobile ? 17 : 20, letterSpacing: "-0.02em" }}>{val}</p>
                  <p style={{ margin: "2px 0 0", color: "rgba(255,255,255,0.55)", fontSize: 11, fontWeight: 500 }}>{lab}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </>
  );
}

/* ── tiny reusable sub-components ── */

function HoverButton({ style, hoverStyle, children }: {
  style: CSSProperties;
  hoverStyle: CSSProperties;
  children: React.ReactNode;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      style={{ ...style, ...(hovered ? hoverStyle : {}) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </button>
  );
}

function ArrowBtn({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "absolute",
        top: "50%",
        [side]: -18,
        transform: "translateY(-50%)",
        zIndex: 10,
        width: 38, height: 38,
        borderRadius: "50%",
        background: "#fff",
        border: "1.5px solid #E4EAE7",
        boxShadow: hovered ? "0 6px 20px rgba(0,0,0,0.14)" : "0 4px 12px rgba(0,0,0,0.08)",
        fontSize: 20, cursor: "pointer", color: "#1A7A4A",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontWeight: 700, transition: "box-shadow 0.15s",
        outline: "none",
      }}
    >
      {side === "left" ? "‹" : "›"}
    </button>
  );
}