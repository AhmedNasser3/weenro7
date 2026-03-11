"use client";

import React, { useEffect, useMemo, useState } from "react";
import translations from "./translations.json";
import "../../assets/scss/pages/HomeN.scss";
type Lang = "ar" | "en";

type Translations = typeof translations;
type TranslationKeys = {
    [K in keyof Translations["ar"]]: K extends "cards" | "lead" | "footer"
        ? { [P in keyof Translations["ar"][K]]: string }
        : string;
};

type ComingSoonConfig = {
    phone: string;
    email: string;
    whatsapp_link: string;
    enable_leads: boolean;
    texts?: {
        ar?: Partial<Translations["ar"]>;
        en?: Partial<Translations["en"]>;
    };
};

const DEFAULT_CONFIG: ComingSoonConfig = {
    phone: "96565116669+",
    email: "info@weenaro7.com",
    whatsapp_link: "https://reach.link/weenaro7",
    enable_leads: true,
};

function cx(...classes: Array<string | false | null | undefined>) {
    return classes.filter(Boolean).join(" ");
}

export default function Home() {
    const [lang, setLang] = useState<Lang>("ar");
    const isRTL = lang === "ar";
    const dir = isRTL ? "rtl" : "ltr";

    const [config, setConfig] = useState<ComingSoonConfig>(DEFAULT_CONFIG);

    // Translation system مع API override
    const tBase = translations[lang];
    const t = useMemo(() => {
        const apiTexts = config.texts?.[lang] || {};
        return deepMerge(tBase, apiTexts as any);
    }, [lang, config]);

    // Config fetch
    useEffect(() => {
        (async () => {
            try {
                const res = await fetch("/api/config/coming-soon", {
                    cache: "no-store",
                });
                if (!res.ok) return;
                const data = (await res.json()) as ComingSoonConfig;
                setConfig((prev) => ({ ...prev, ...data }));
            } catch {
                // ignore
            }
        })();
    }, []);

    // Consent tracking
    const consentAccepted = useMemo(() => {
        if (typeof window === "undefined") return false;
        return localStorage.getItem("cookie_consent") === "accepted";
    }, []);

    function track(eventName: string, payload?: Record<string, any>) {
        if (!consentAccepted) return;
        console.log("track", eventName, payload);
    }

    useEffect(() => {
        track("view_coming_soon");
    }, [consentAccepted]);

    const telHref = useMemo(
        () => `tel:${config.phone.replace(/\s+/g, "")}`,
        [config.phone],
    );
    const mailHref = useMemo(() => `mailto:${config.email}`, [config.email]);

    // Lead form
    const [lead, setLead] = useState("");
    const [leadState, setLeadState] = useState<
        "idle" | "loading" | "success" | "error"
    >("idle");

    // Footer Contact Form State
    const [showEmailField, setShowEmailField] = useState(false);
    const [showPhoneField, setShowPhoneField] = useState(false);
    const [footerEmail, setFooterEmail] = useState("");
    const [footerPhone, setFooterPhone] = useState("");

    function openWhatsApp(phone: string, message: string) {
        const cleanPhone = phone.replace(/\s+/g, "");
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
        window.open(whatsappUrl, "_blank");
    }

    async function submitLead(e: React.FormEvent) {
        e.preventDefault();
        if (!config.enable_leads) return;

        if (lead.trim().length >= 3) {
            const message =
                lang === "ar"
                    ? "مرحباً! أنا مهتم بمنصة وين أروح، متى الإطلاق؟"
                    : "Hello! I'm interested in Ween Aro7 platform, when is the launch?";
            openWhatsApp(config.phone.replace(/\s+/g, ""), message);

            setLeadState("loading");
            try {
                const res = await fetch("/api/leads", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        phone: isPhoneLike(lead) ? lead : undefined,
                        email: isEmailLike(lead) ? lead : undefined,
                        source: "coming_soon",
                        lang,
                    }),
                });

                if (!res.ok) throw new Error("bad");
                setLeadState("success");
                setLead("");
                track("submit_lead");
                setTimeout(() => setLeadState("idle"), 3000);
            } catch {
                setLeadState("error");
                setTimeout(() => setLeadState("idle"), 3000);
            }
        }
    }

    // Footer contact submit - يفتح WhatsApp مباشرة مع الرسالة الجاهزة
    function submitFooterContact(e: React.FormEvent) {
        e.preventDefault();
        let hasValidData = false;
        let contactInfo = "";

        if (footerEmail && isEmailLike(footerEmail)) {
            hasValidData = true;
            contactInfo += `الإيميل: ${footerEmail}`;
        }
        if (footerPhone && isPhoneLike(footerPhone)) {
            hasValidData = true;
            contactInfo += `${contactInfo ? "\n" : ""}رقم الهاتف: ${footerPhone}`;
        }

        if (!hasValidData) return;

        const message =
            lang === "ar"
                ? `مرحباً! أريد التواصل معكم\n${contactInfo}\nمتى إطلاق منصة وين أروح؟`
                : `Hello! I want to contact you\n${contactInfo}\nWhen will Ween Aro7 platform launch?`;

        openWhatsApp(config.phone.replace(/\s+/g, ""), message);

        // Reset form
        setFooterEmail("");
        setFooterPhone("");
        setShowEmailField(false);
        setShowPhoneField(false);
        track("whatsapp_from_footer");
    }

    return (
        <main
            dir={dir}
            className={cx("aurora-main", isRTL ? "aurora-rtl" : "aurora-ltr")}
        >
            {/* Enhanced Background with Texture */}
            <div className="nebula-canvas">
                {/* Main Background Image */}
                <div className="cosmic-veil" />

                {/* Background Overlay */}
                <div className="shadow-mantle" />

                {/* Texture Overlay - خفيفة */}
                <div
                    className="stellar-dust"
                    style={{
                        backgroundImage:
                            'url("/images/background-texture.avif")',
                        opacity: 0.15,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "repeat",
                    }}
                />

                {/* Stars Effect */}
                <div className="starfield-drift" />

                {/* Glow Effects */}
                <div className="aurora-glow-north" />
                <div className="aurora-glow-south" />
            </div>

            <div className="galaxy-container">
                {/* Hero */}
                <section className="phoenix-hero">
                    <span className="quantum-badge">{t.badge}</span>
                    <h1 className="titan-title">{t.title}</h1>
                    <p className="nebula-description">
                        {t.subtitle1}
                        {t.subtitle2 && <br />}
                        {t.subtitle2}
                    </p>
                    {/* <div className="supernova-cta">
                        <a
                            href={config.whatsapp_link}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => track("click_whatsapp")}
                            className="vortex-btn primary pulsar-glow"
                        >
                            {t.cta}
                        </a>
                        <p className="orbit-hint">{t.helper}</p>
                    </div> */}
                </section>

                {/* Contact Cards */}
                <section className="portal-contacts">
                    <ContactCard
                        title={t.cards.waTitle}
                        subtitle=""
                        icon="phone"
                        href={config.whatsapp_link}
                        label={t.cta}
                        onClick={() => track("click_whatsapp")}
                    />

                    {config.enable_leads && (
                        <form onSubmit={submitLead} className="stargate-form">
                            <input
                                value={lead}
                                onChange={(e) => setLead(e.target.value)}
                                placeholder={t.lead.placeholder}
                                className="warp-field"
                                disabled={leadState === "loading"}
                            />
                            <button
                                type="submit"
                                className="hyperspace-btn"
                                disabled={
                                    leadState === "loading" ||
                                    lead.trim().length < 3
                                }
                            >
                                {t.lead.button}
                            </button>
                        </form>
                    )}

                    <div className="transmission-status">
                        {leadState === "success" && (
                            <span className="signal-success">
                                {t.lead.success}
                            </span>
                        )}
                        {leadState === "error" && (
                            <span className="distortion-error">
                                {t.lead.error}
                            </span>
                        )}
                        {leadState === "idle" && config.enable_leads && (
                            <span>{t.lead.note}</span>
                        )}
                    </div>
                </section>

                {/* Footer */}
                <footer className="cosmic-footer">
                    <div className="stellar-nav">
                        <a href="/terms" className="lunar-link">
                            {t.footer.terms}
                        </a>
                        <span className="nova-separator">•</span>
                        <a href="/privacy" className="lunar-link">
                            {t.footer.privacy}
                        </a>
                        <span className="nova-separator">•</span>
                        <a href="/cookies" className="lunar-link">
                            {t.footer.cookies}
                        </a>
                    </div>

                    {/* Footer Contact Form */}
                    <div className="interstellar-contact">
                        <h4>{lang === "ar" ? "تواصل معنا" : "Contact Us"}</h4>
                        <form
                            onSubmit={submitFooterContact}
                            className="quantum-form"
                        >
                            <div className="field-cluster">
                                <input
                                    type="email"
                                    value={footerEmail}
                                    onChange={(e) => {
                                        setFooterEmail(e.target.value);
                                        if (e.target.value && !showPhoneField) {
                                            setShowPhoneField(true);
                                        }
                                    }}
                                    placeholder={
                                        lang === "ar" ? "الإيميل" : "Email"
                                    }
                                    className="plasma-input"
                                />
                                {showPhoneField && (
                                    <input
                                        type="tel"
                                        value={footerPhone}
                                        onChange={(e) =>
                                            setFooterPhone(e.target.value)
                                        }
                                        placeholder={
                                            lang === "ar"
                                                ? "رقم الهاتف (اختياري)"
                                                : "Phone (optional)"
                                        }
                                        className="plasma-input"
                                    />
                                )}
                            </div>
                            <button type="submit" className="singularity-btn">
                                {lang === "ar" ? "إرسال" : "Send"}
                            </button>
                        </form>
                    </div>

                    <p className="void-message">{t.footer.hours}</p>
                </footer>
            </div>
        </main>
    );
}

interface ContactCardProps {
    title: string;
    subtitle: string;
    icon: "fab" | "phone" | "email";
    href: string;
    label: string;
    onClick?: () => void;
}

function ContactCard({
    title,
    subtitle,
    icon,
    href,
    label,
    onClick,
}: ContactCardProps) {
    return (
        <div className="beacon-card">
            <div className="radiance-icon">
                <Icon kind={icon} />
            </div>
            <div className="spectrum-content">
                <h3 className="beacon-title">{title}</h3>
                <p className="frequency-text">{subtitle}</p>

                <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    onClick={onClick}
                    className="rift-btn"
                >
                    {label}
                </a>
            </div>
            {/* ✅ صورة QR بدل الباركود */}
            <div className="holo-qr">
                <div className="matrix-container">
                    <img
                        src="/images/barcode.jpeg"
                        alt="WhatsApp QR Code"
                        className="quantum-matrix"
                    />
                </div>
            </div>
        </div>
    );
}

function Icon({ kind }: { kind: "fab" | "phone" | "email" }) {
    const common = { width: 36, height: 36 };
    if (kind === "phone") {
        return (
            <svg {...common} viewBox="0 0 24 24" fill="none">
                <path
                    d="M6.5 3.5l3 2.5-1.5 2.5c1.2 2.2 2.9 3.9 5.1 5.1L15.6 12 18 15l-2.4 2.4c-.6.6-1.5.8-2.3.5-4.9-1.7-8.5-5.3-10.2-10.2-.3-.8-.1-1.7.5-2.3L6.5 3.5z"
                    stroke="white"
                    strokeOpacity="0.9"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                />
            </svg>
        );
    }
    if (kind === "email") {
        return (
            <svg {...common} viewBox="0 0 24 24" fill="none">
                <path
                    d="M4 7.5A2.5 2.5 0 016.5 5h11A2.5 2.5 0 0120 7.5v9A2.5 2.5 0 0117.5 19h-11A2.5 2.5 0 014 16.5v-9z"
                    stroke="white"
                    strokeOpacity="0.9"
                    strokeWidth="1.5"
                />
                <path
                    d="M5.5 7l6.5 5 6.5-5"
                    stroke="white"
                    strokeOpacity="0.9"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                />
            </svg>
        );
    }
    // WhatsApp icon
    return (
        <svg {...common} viewBox="0 0 24 24" fill="#25D366">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
        </svg>
    );
}

// Helpers
function isEmailLike(v: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function isPhoneLike(v: string) {
    const s = v.replace(/\s+/g, "");
    return /^\+?\d{7,15}$/.test(s);
}

function deepMerge<T>(base: T, override: Partial<T>): T {
    if (!override) return base;
    const out: any = Array.isArray(base)
        ? [...(base as any)]
        : { ...(base as any) };
    for (const k of Object.keys(override as any)) {
        const bv = (base as any)[k];
        const ov = (override as any)[k];
        out[k] =
            bv && typeof bv === "object" && !Array.isArray(bv)
                ? deepMerge(bv, ov)
                : (ov ?? bv);
    }
    return out;
}
