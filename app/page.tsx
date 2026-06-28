"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { sendContactEmail } from "../actions";
import { en } from "../translations/en";
import { fr } from "../translations/fr";
import type { Translation } from "../translations/en";

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(0,40,85,0.1)" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          textAlign: "left",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "20px 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <span
          style={{
            fontFamily: "var(--fh)",
            fontSize: "15px",
            fontWeight: 600,
            color: NAVY,
            lineHeight: 1.4,
          }}
        >
          {q}
        </span>
        <span
          style={{
            color: GOLD,
            fontSize: "22px",
            lineHeight: 1,
            flexShrink: 0,
            transition: "transform 0.2s",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>
      {open && (
        <p
          style={{
            fontSize: "14px",
            color: "rgba(0,40,85,0.65)",
            lineHeight: 1.75,
            paddingBottom: "20px",
            marginTop: "-4px",
          }}
        >
          {a}
        </p>
      )}
    </div>
  );
}

const NAVY = "#002855";
const NAVY_MID = "#1e3a5f";
const NAVY_LIGHT = "#3b5998";
const GOLD = "#d4af37";
const GOLD_LIGHT = "#f0d78c";
const HERO_BG = "#010818";
const BG = "#f4f7fb";
const BG2 = "#ffffff";

export default function LandingPage() {
  const [lang, setLang] = useState<"en" | "fr">("en");
  const [scrolled, setScrolled] = useState(false);
  const [formState, setFormState] = useState<"idle" | "sending" | "success">("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  });

  const t: Translation = lang === "en" ? en : fr;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("sending");
    setFormError(null);
    try {
      const fd = new FormData();
      fd.append("name", formData.name);
      fd.append("company", formData.company);
      fd.append("phoneNumber", formData.phone);
      fd.append("email", formData.email);
      fd.append("message", formData.message);
      const result = await sendContactEmail(fd);
      if (!result.success) {
        setFormError(result.error ?? "Something went wrong. Please try again.");
        setFormState("idle");
        return;
      }
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Network error. Please try again.");
      setFormState("idle");
      return;
    }
    setFormState("success");
  };

  const sectionPad = "96px clamp(20px,5vw,80px)";
  const BORDER = "rgba(255,255,255,0.07)";
  const LBORDER = "rgba(0,40,85,0.1)";
  const TEXT = "#f0f4ff";
  const TEXT2 = "rgba(255,255,255,0.52)";
  const DTEXT2 = "rgba(0,40,85,0.62)";

  const labelStyle: React.CSSProperties = {
    display: "inline-block",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: GOLD,
    marginBottom: "12px",
  };

  const h2Style: React.CSSProperties = {
    fontFamily: "var(--fh)",
    fontSize: "clamp(28px,4vw,44px)",
    fontWeight: 800,
    color: NAVY,
    letterSpacing: "-0.025em",
    lineHeight: 1.12,
    marginBottom: "14px",
  };

  const subStyle: React.CSSProperties = {
    fontSize: "16px",
    color: DTEXT2,
    lineHeight: 1.65,
    maxWidth: "540px",
  };

  return (
    <div style={{ background: BG, color: NAVY, fontFamily: "var(--fb)", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800;12..96,900&family=Inter:wght@400;500;600&display=swap');
        :root { --fh: 'Bricolage Grotesque', sans-serif; --fb: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        a { color: inherit; text-decoration: none; }
        button, input, textarea { font-family: inherit; }
        @keyframes floatY { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes glowPulse { 0%, 100% { opacity: 0.45; } 50% { opacity: 0.8; } }
        .float { animation: floatY 6s ease-in-out infinite; }
        .fu1 { animation: fadeUp 0.7s 0.00s ease both; }
        .fu2 { animation: fadeUp 0.7s 0.12s ease both; }
        .fu3 { animation: fadeUp 0.7s 0.24s ease both; }
        .fu4 { animation: fadeUp 0.7s 0.38s ease both; }
        .btn-p {
          display: inline-block; text-align: center; cursor: pointer;
          background: linear-gradient(135deg, ${NAVY} 0%, ${NAVY_MID} 100%);
          color: #fff; border: none; border-radius: 10px;
          padding: 13px 26px; font-size: 15px; font-weight: 700;
          box-shadow: 0 4px 20px rgba(0,40,85,0.3);
          transition: opacity 0.18s, transform 0.18s;
        }
        .btn-p:hover { opacity: 0.88; transform: translateY(-1px); }
        .btn-g {
          display: inline-block; text-align: center; cursor: pointer;
          background: rgba(0,40,85,0.07); border: 1px solid rgba(0,40,85,0.22);
          color: ${NAVY}; border-radius: 10px;
          padding: 13px 26px; font-size: 15px; font-weight: 600;
          transition: background 0.18s;
        }
        .btn-g:hover { background: rgba(0,40,85,0.13); }
        .btn-gold {
          display: inline-block; text-align: center; cursor: pointer;
          background: linear-gradient(135deg, ${GOLD} 0%, #b8941f 100%);
          color: ${NAVY}; border: none; border-radius: 10px;
          padding: 13px 26px; font-size: 15px; font-weight: 700;
          box-shadow: 0 4px 20px rgba(212,175,55,0.25);
          transition: opacity 0.18s, transform 0.18s;
        }
        .btn-gold:hover { opacity: 0.9; transform: translateY(-1px); }
        .dot-bg {
          background-image: radial-gradient(circle, rgba(59,89,152,0.15) 1px, transparent 1px);
          background-size: 28px 28px;
        }
        .step-card:hover { border-color: rgba(212,175,55,0.25) !important; }
        .step-card { transition: border-color 0.2s ease; }
        .venture-card { transition: transform 0.22s ease, box-shadow 0.22s ease; }
        .venture-card:hover { transform: translateY(-4px); box-shadow: 0 20px 60px rgba(0,40,85,0.12); }
        .input-field {
          width: 100%; background: #ffffff;
          border: 1px solid rgba(0,40,85,0.18); border-radius: 10px;
          padding: 12px 16px; font-size: 15px; color: ${NAVY}; outline: none;
          transition: border-color 0.15s;
        }
        .input-field:focus { border-color: rgba(59,89,152,0.5); }
        textarea.input-field { resize: vertical; min-height: 120px; }
        @media (max-width: 768px) {
          .hide-mob { display: none !important; }
          .show-mob { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mob { display: none !important; }
        }
      `}</style>

      {/* Promo bar */}
      <div
        style={{
          background: `linear-gradient(90deg, ${NAVY} 0%, ${NAVY_MID} 100%)`,
          textAlign: "center",
          padding: "9px 16px",
          fontSize: "12.5px",
          fontWeight: 600,
          letterSpacing: "0.04em",
          color: GOLD_LIGHT,
        }}
      >
        {t.promo}
      </div>

      {/* Nav */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: scrolled ? "rgba(1,8,24,0.96)" : "rgba(1,8,24,0.75)",
          backdropFilter: "blur(18px)",
          borderBottom: scrolled ? `1px solid ${BORDER}` : "1px solid transparent",
          padding: "0 clamp(16px,4vw,48px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "72px",
          transition: "background 0.3s, border-color 0.3s",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "36px" }}>
          <Image
            src="/logo.png"
            alt="Acadia Venture Studio"
            width={160}
            height={80}
            style={{
              height: "44px",
              width: "auto",
              background: "#fff",
              borderRadius: "8px",
              padding: "5px 9px",
            }}
            priority
          />
          <div className="hide-mob" style={{ display: "flex", gap: "28px" }}>
            {[
              { href: "#about", label: t.navAbout },
              { href: "#portfolio", label: t.navPortfolio },
              { href: "#approach", label: t.navApproach },
              { href: "#contact", label: t.navContact },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{ fontSize: "14px", fontWeight: 500, color: "rgba(255,255,255,0.5)", transition: "color 0.15s" }}
                onMouseOver={(e) => (e.currentTarget.style.color = TEXT)}
                onMouseOut={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button
            onClick={() => setLang(lang === "en" ? "fr" : "en")}
            style={{
              background: "rgba(255,255,255,0.07)",
              border: `1px solid ${BORDER}`,
              borderRadius: "8px",
              color: GOLD_LIGHT,
              fontSize: "11px",
              fontWeight: 700,
              padding: "6px 12px",
              cursor: "pointer",
              letterSpacing: "0.07em",
            }}
          >
            🌐 {t.langSwitch}
          </button>
          <a href="#contact" className="btn-gold hide-mob" style={{ padding: "9px 20px", fontSize: "14px" }}>
            {t.navCta}
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section
        className="dot-bg"
        style={{
          backgroundColor: HERO_BG,
          minHeight: "92vh",
          display: "flex",
          alignItems: "center",
          padding: "80px clamp(20px,5vw,80px) 64px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-15%",
            left: "-8%",
            width: "680px",
            height: "680px",
            background: "radial-gradient(circle, rgba(30,58,95,0.2) 0%, transparent 65%)",
            pointerEvents: "none",
            animation: "glowPulse 4s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-10%",
            right: "-5%",
            width: "500px",
            height: "500px",
            background: "radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            width: "100%",
            display: "flex",
            gap: "64px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: "1 1 440px", maxWidth: "620px" }}>
            <div
              className="fu1"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(212,175,55,0.1)",
                border: "1px solid rgba(212,175,55,0.25)",
                borderRadius: "999px",
                padding: "6px 16px",
                marginBottom: "24px",
                fontSize: "12px",
                fontWeight: 600,
                color: GOLD_LIGHT,
                letterSpacing: "0.05em",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: GOLD,
                  boxShadow: `0 0 8px ${GOLD}`,
                  flexShrink: 0,
                }}
              />
              {t.heroBadge}
            </div>

            <h1
              className="fu2"
              style={{
                fontFamily: "var(--fh)",
                fontSize: "clamp(40px,5.5vw,68px)",
                fontWeight: 900,
                lineHeight: 1.03,
                letterSpacing: "-0.04em",
                color: TEXT,
                marginBottom: "24px",
                whiteSpace: "pre-line",
              }}
            >
              {t.heroTitle}
            </h1>

            <p className="fu3" style={{ fontSize: "17px", color: TEXT2, lineHeight: 1.72, marginBottom: "36px" }}>
              {t.heroSub}
            </p>

            <div className="fu4" style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "28px" }}>
              <a href="#contact" className="btn-gold">{t.heroCta}</a>
              <a
                href="#portfolio"
                className="btn-g"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", color: "#e2e8f8" }}
              >
                {t.heroCtaSecondary}
              </a>
            </div>

            <div className="fu4" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {t.heroTrust.map((chip) => (
                <span
                  key={chip}
                  style={{
                    background: "rgba(59,89,152,0.12)",
                    border: "1px solid rgba(59,89,152,0.25)",
                    borderRadius: "999px",
                    padding: "5px 13px",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: GOLD_LIGHT,
                    letterSpacing: "0.02em",
                  }}
                >
                  ✓ {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Hero visual — logo mark */}
          <div
            className="hide-mob float"
            style={{
              flex: "0 0 auto",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "-60px",
                background: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(30,58,95,0.25) 0%, transparent 70%)",
                pointerEvents: "none",
                animation: "glowPulse 3.5s ease-in-out infinite",
              }}
            />
            <div
              style={{
                background: "#fff",
                border: "1px solid rgba(212,175,55,0.3)",
                borderRadius: "24px",
                padding: "40px 48px",
                boxShadow: "0 40px 100px rgba(0,0,0,0.5), 0 0 0 6px rgba(212,175,55,0.06)",
              }}
            >
              <Image
                src="/logo.png"
                alt="Acadia Venture Studio"
                width={280}
                height={280}
                style={{ width: "280px", height: "auto", display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        style={{
          background: BG2,
          borderTop: `1px solid ${LBORDER}`,
          borderBottom: `1px solid ${LBORDER}`,
          padding: "52px clamp(20px,5vw,80px)",
        }}
      >
        <div
          style={{
            maxWidth: "920px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
            gap: "32px",
            textAlign: "center",
          }}
        >
          {t.stats.map((s) => (
            <div key={s.label}>
              <div
                style={{
                  fontFamily: "var(--fh)",
                  fontSize: "48px",
                  fontWeight: 900,
                  color: NAVY,
                  letterSpacing: "-0.04em",
                  lineHeight: 1,
                  marginBottom: "8px",
                }}
              >
                {s.val}
              </div>
              <div
                style={{
                  width: "20px",
                  height: "2px",
                  borderRadius: "99px",
                  background: GOLD,
                  margin: "0 auto 8px",
                  opacity: 0.6,
                }}
              />
              <div style={{ fontSize: "13px", color: DTEXT2, fontWeight: 500, letterSpacing: "0.02em" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" style={{ padding: sectionPad }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <span style={labelStyle}>{t.aboutLabel}</span>
            <h2 style={h2Style}>{t.aboutTitle}</h2>
            <p style={{ ...subStyle, margin: "0 auto" }}>{t.aboutSub}</p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: "20px",
            }}
          >
            {t.aboutPoints.map((p) => (
              <div
                key={p.title}
                style={{
                  background: BG2,
                  border: `1px solid ${LBORDER}`,
                  borderRadius: "16px",
                  padding: "32px",
                }}
              >
                <div style={{ fontSize: "32px", marginBottom: "16px", lineHeight: 1 }}>{p.icon}</div>
                <h3
                  style={{
                    fontFamily: "var(--fh)",
                    fontSize: "18px",
                    fontWeight: 700,
                    color: NAVY,
                    marginBottom: "10px",
                  }}
                >
                  {p.title}
                </h3>
                <p style={{ fontSize: "14px", color: DTEXT2, lineHeight: 1.72 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section
        id="approach"
        style={{
          background: BG2,
          borderTop: `1px solid ${LBORDER}`,
          borderBottom: `1px solid ${LBORDER}`,
          padding: sectionPad,
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <span style={labelStyle}>{t.approachLabel}</span>
            <h2 style={h2Style}>{t.approachTitle}</h2>
          </div>
          <div style={{ position: "relative" }}>
            <div
              className="hide-mob"
              style={{
                position: "absolute",
                top: "28px",
                left: "10%",
                right: "10%",
                height: "1px",
                background: `linear-gradient(90deg,transparent,rgba(212,175,55,0.2) 15%,rgba(212,175,55,0.2) 85%,transparent)`,
              }}
            />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
                gap: "8px",
              }}
            >
              {t.approachSteps.map((step, i) => (
                <div
                  key={step.num}
                  className="step-card"
                  style={{
                    textAlign: "center",
                    padding: "0 12px",
                    borderRadius: "12px",
                    border: "1px solid transparent",
                  }}
                >
                  <div
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      background: i === 0 ? `linear-gradient(135deg,${NAVY},${NAVY_MID})` : "rgba(0,40,85,0.06)",
                      border: i === 0 ? "none" : "1px solid rgba(212,175,55,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 16px",
                      fontSize: "22px",
                    }}
                  >
                    {step.icon}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--fh)",
                      fontSize: "10px",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: GOLD,
                      textTransform: "uppercase",
                      marginBottom: "6px",
                    }}
                  >
                    Step {step.num}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--fh)",
                      fontSize: "14px",
                      fontWeight: 700,
                      color: NAVY,
                      marginBottom: "8px",
                      lineHeight: 1.3,
                    }}
                  >
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "13px", color: DTEXT2, lineHeight: 1.65 }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" style={{ padding: sectionPad }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <span style={labelStyle}>{t.portfolioLabel}</span>
            <h2 style={h2Style}>{t.portfolioTitle}</h2>
            <p style={{ ...subStyle, margin: "0 auto" }}>{t.portfolioSub}</p>
          </div>

          {t.ventures.map((v) => (
            <div
              key={v.name}
              className="venture-card"
              style={{
                background: BG2,
                border: `1px solid ${LBORDER}`,
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 8px 32px rgba(0,40,85,0.06)",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
                  gap: "0",
                }}
              >
                <div
                  style={{
                    background: "linear-gradient(160deg,#064E3B 0%,#065F46 60%,#059669 100%)",
                    padding: "40px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "20px",
                  }}
                >
                  <Image
                    src="/cleaniq-logo.png"
                    alt={v.name}
                    width={200}
                    height={60}
                    style={{ height: "56px", width: "auto", background: "white", borderRadius: "10px", padding: "8px 14px" }}
                  />
                  <span
                    style={{
                      background: "rgba(16,185,129,0.15)",
                      border: "1px solid rgba(16,185,129,0.3)",
                      borderRadius: "999px",
                      padding: "4px 14px",
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#6ee7b7",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    ● {t.portfolioLive}
                  </span>
                </div>
                <div style={{ padding: "40px" }}>
                  <p
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: NAVY_LIGHT,
                      marginBottom: "8px",
                    }}
                  >
                    {v.tagline}
                  </p>
                  <h3
                    style={{
                      fontFamily: "var(--fh)",
                      fontSize: "24px",
                      fontWeight: 800,
                      color: NAVY,
                      marginBottom: "12px",
                    }}
                  >
                    {v.name}
                  </h3>
                  <p style={{ fontSize: "15px", color: DTEXT2, lineHeight: 1.72, marginBottom: "20px" }}>
                    {v.desc}
                  </p>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "24px" }}>
                    {v.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          background: "rgba(0,40,85,0.06)",
                          border: `1px solid ${LBORDER}`,
                          borderRadius: "999px",
                          padding: "4px 12px",
                          fontSize: "12px",
                          fontWeight: 500,
                          color: "rgba(0,40,85,0.6)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-p"
                    style={{ fontSize: "14px", padding: "11px 22px" }}
                  >
                    {t.portfolioVisit} →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Acadia */}
      <section
        style={{
          background: `linear-gradient(160deg, ${NAVY} 0%, ${NAVY_MID} 60%, #2a4a7a 100%)`,
          padding: sectionPad,
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <span style={{ ...labelStyle, color: GOLD_LIGHT }}>{t.whyLabel}</span>
            <h2 style={{ ...h2Style, color: "#fff" }}>{t.whyTitle}</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: "20px",
            }}
          >
            {t.why.map((w) => (
              <div
                key={w.title}
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "16px",
                  padding: "28px",
                  display: "flex",
                  gap: "16px",
                  alignItems: "flex-start",
                  backdropFilter: "blur(8px)",
                }}
              >
                <span style={{ fontSize: "36px", lineHeight: 1, flexShrink: 0 }}>{w.icon}</span>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--fh)",
                      fontSize: "17px",
                      fontWeight: 700,
                      color: "#fff",
                      marginBottom: "8px",
                    }}
                  >
                    {w.title}
                  </h3>
                  <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)", lineHeight: 1.65 }}>
                    {w.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: sectionPad }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <h2 style={h2Style}>{t.faqTitle}</h2>
          </div>
          {t.faqItems.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        style={{
          background: BG2,
          borderTop: `1px solid ${LBORDER}`,
          padding: sectionPad,
        }}
      >
        <div style={{ maxWidth: "540px", margin: "0 auto" }}>
          {formState === "success" ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  background: "rgba(0,40,85,0.08)",
                  border: "1px solid rgba(0,40,85,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "26px",
                  margin: "0 auto 22px",
                  color: NAVY,
                }}
              >
                ✓
              </div>
              <h2
                style={{
                  fontFamily: "var(--fh)",
                  fontSize: "26px",
                  fontWeight: 800,
                  color: NAVY,
                  marginBottom: "12px",
                }}
              >
                {t.successTitle}
              </h2>
              <p style={{ fontSize: "15px", color: DTEXT2, lineHeight: 1.72, marginBottom: "28px" }}>
                {t.successSub}
              </p>
              <button onClick={() => setFormState("idle")} className="btn-g">
                {t.backBtn}
              </button>
            </div>
          ) : (
            <>
              <div style={{ textAlign: "center", marginBottom: "40px" }}>
                <span style={labelStyle}>{t.contactLabel}</span>
                <h2 style={h2Style}>{t.contactTitle}</h2>
                <p style={{ ...subStyle, margin: "0 auto" }}>{t.contactSub}</p>
              </div>

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {[
                  { label: t.labelName, key: "name", type: "text", required: true },
                  { label: t.labelCompany, key: "company", type: "text", required: false },
                  { label: t.labelPhone, key: "phone", type: "tel", required: false },
                  { label: t.labelEmail, key: "email", type: "email", required: true },
                ].map((field) => (
                  <div key={field.key}>
                    <label
                      style={{
                        display: "block",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "rgba(0,40,85,0.55)",
                        marginBottom: "6px",
                        letterSpacing: "0.07em",
                        textTransform: "uppercase",
                      }}
                    >
                      {field.label}
                    </label>
                    <input
                      className="input-field"
                      type={field.type}
                      required={field.required}
                      value={formData[field.key as keyof typeof formData]}
                      onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    />
                  </div>
                ))}
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "rgba(0,40,85,0.55)",
                      marginBottom: "6px",
                      letterSpacing: "0.07em",
                      textTransform: "uppercase",
                    }}
                  >
                    {t.labelMessage}
                  </label>
                  <textarea
                    className="input-field"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
                {formError && (
                  <div
                    style={{
                      background: "rgba(220,38,38,0.06)",
                      border: "1px solid rgba(220,38,38,0.25)",
                      borderRadius: "10px",
                      padding: "12px 16px",
                      fontSize: "13px",
                      color: "#b91c1c",
                      lineHeight: 1.5,
                    }}
                  >
                    {formError}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={formState === "sending"}
                  className="btn-p"
                  style={{
                    marginTop: "8px",
                    padding: "14px",
                    fontSize: "15px",
                    width: "100%",
                    opacity: formState === "sending" ? 0.6 : 1,
                    cursor: formState === "sending" ? "not-allowed" : "pointer",
                  }}
                >
                  {formState === "sending" ? t.sendingBtn : t.submitBtn}
                </button>
              </form>
            </>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#010818",
          borderTop: `1px solid ${BORDER}`,
          padding: "40px clamp(20px,5vw,80px)",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <Image
              src="/logo.png"
              alt="Acadia Venture Studio"
              width={140}
              height={70}
              style={{
                height: "48px",
                width: "auto",
                marginBottom: "10px",
                background: "#fff",
                borderRadius: "8px",
                padding: "6px 10px",
              }}
            />
            <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)" }}>📍 {t.footerLoc}</div>
            <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.2)", marginTop: "3px" }}>
              {t.madeIn}
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <span
              style={{
                background: "rgba(212,175,55,0.08)",
                border: "1px solid rgba(212,175,55,0.15)",
                borderRadius: "999px",
                padding: "5px 13px",
                fontSize: "11px",
                fontWeight: 600,
                color: GOLD_LIGHT,
              }}
            >
              {t.footerTagline}
            </span>
            <a
              href="https://www.acadiacleaniq.ca"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "rgba(16,185,129,0.08)",
                border: "1px solid rgba(16,185,129,0.15)",
                borderRadius: "999px",
                padding: "5px 13px",
                fontSize: "11px",
                fontWeight: 600,
                color: "#6ee7b7",
              }}
            >
              Acadia CleanIQ →
            </a>
          </div>

          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.2)" }}>
            © {new Date().getFullYear()} Acadia Venture Studio. {t.footerRights}
          </div>
        </div>
      </footer>

      {/* Mobile sticky CTA */}
      <div
        className="show-mob"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "10px 16px 20px",
          background: "rgba(1,8,24,0.96)",
          backdropFilter: "blur(14px)",
          borderTop: `1px solid ${BORDER}`,
          zIndex: 200,
          display: "none",
        }}
      >
        <a href="#contact" className="btn-gold" style={{ display: "block", width: "100%", padding: "14px" }}>
          {t.mobileCta}
        </a>
      </div>
    </div>
  );
}
