import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaPhone,
    FaEnvelope,
    FaFacebook,
    FaWhatsapp,
    FaInstagram,
    FaLinkedin,
    FaTelegram,
    FaPinterest,
    FaSnapchat,
    FaDiscord,
    FaReddit,
    FaYoutube,
    FaGlobe,
    FaMapMarkerAlt,
    FaPalette,
    FaArrowUp,
    FaUtensils,
    FaTimes,
    FaStar,
    FaClock,
    FaSearch,
} from "react-icons/fa";
import { FaXTwitter, FaTiktok, FaThreads } from "react-icons/fa6";

/**
 * RestaurantMenu.jsx — Ultra Premium Edition
 *
 * All original business logic is untouched: category filtering, theme
 * switching + localStorage persistence, responsive grid, and floating
 * buttons. Only the UI layer is styled — layered aurora/mesh backgrounds,
 * noise texture, cinematic hero, sliding-indicator category tabs, and
 * redesigned product cards.
 *
 * NEW: a premium full-screen loading screen is shown while the hero image
 * preloads (and for a minimum "brand moment" duration), then fades out
 * into the menu using AnimatePresence. Uses the same theme accent colors
 * so it feels like part of the same design system, not a generic spinner.
 *
 * Social links are fully data-driven: `restaurant.social` can contain
 * any number of platforms (whatsapp, facebook, instagram, twitter,
 * youtube, linkedin, telegram, pinterest, snapchat, tiktok, threads,
 * discord, reddit, website, googleMaps, ...). Whatever keys are present
 * get rendered automatically with the right icon/brand color; anything
 * not in the known list still renders with a generic globe icon instead
 * of being silently dropped — so no platform needs special-casing and
 * nothing breaks if a key is missing.
 */

// ---------------------------------------------------------------------------
// Social platform metadata — icon + label + brand color per known key.
// Anything not listed here still works via the fallback in getSocialMeta().
// ---------------------------------------------------------------------------
const SOCIAL_META = {
    whatsapp: { Icon: FaWhatsapp, label: "WhatsApp", color: "#25D366" },
    facebook: { Icon: FaFacebook, label: "Facebook", color: "#1877F2" },
    instagram: { Icon: FaInstagram, label: "Instagram", color: "#E1306C" },
    twitter: { Icon: FaXTwitter, label: "Twitter / X", color: "#000000" },
    x: { Icon: FaXTwitter, label: "X", color: "#000000" },
    youtube: { Icon: FaYoutube, label: "YouTube", color: "#FF0000" },
    linkedin: { Icon: FaLinkedin, label: "LinkedIn", color: "#0A66C2" },
    telegram: { Icon: FaTelegram, label: "Telegram", color: "#26A5E4" },
    pinterest: { Icon: FaPinterest, label: "Pinterest", color: "#E60023" },
    snapchat: { Icon: FaSnapchat, label: "Snapchat", color: "#FFFC00" },
    tiktok: { Icon: FaTiktok, label: "TikTok", color: "#25F4EE" },
    threads: { Icon: FaThreads, label: "Threads", color: "#000000" },
    discord: { Icon: FaDiscord, label: "Discord", color: "#5865F2" },
    reddit: { Icon: FaReddit, label: "Reddit", color: "#FF4500" },
    website: { Icon: FaGlobe, label: "Website", color: null },
    googlemaps: { Icon: FaMapMarkerAlt, label: "Directions", color: "#34A853" },
};

// Preferred display order; anything present but not listed is appended after.
const SOCIAL_ORDER = [
    "whatsapp",
    "instagram",
    "facebook",
    "twitter",
    "x",
    "threads",
    "youtube",
    "tiktok",
    "linkedin",
    "telegram",
    "pinterest",
    "snapchat",
    "discord",
    "reddit",
    "website",
    "googlemaps",
];

const getSocialMeta = (key) =>
    SOCIAL_META[key.toLowerCase()] ?? { Icon: FaGlobe, label: key, color: null };

// ---------------------------------------------------------------------------
// Sample data (replace with real data, or pass via the `data` prop)
// ---------------------------------------------------------------------------
const SAMPLE_RESTAURANTS = [
    {
        companyName: "Spice Garden Restaurant",
        cuisine: "North Indian · Mughlai · Tandoor",
        hours: "12:00 PM – 11:30 PM",
        rating: 4.8,
        image:
            "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1600&q=80",
        mobile: "+91 9876543210",
        email: "info@spicegarden.com",
        social: {
            whatsapp: "https://wa.me/919876543210",
            facebook: "https://facebook.com/spicegarden",
            instagram: "https://instagram.com/spicegarden",
            twitter: "https://twitter.com/spicegarden",
            youtube: "https://youtube.com/@spicegarden",
            linkedin: "https://linkedin.com/company/spicegarden",
            telegram: "https://t.me/spicegarden",
            pinterest: "https://pinterest.com/spicegarden",
            snapchat: "https://snapchat.com/add/spicegarden",
            tiktok: "https://tiktok.com/@spicegarden",
            threads: "https://www.threads.net/@spicegarden",
            discord: "https://discord.gg/spicegarden",
            reddit: "https://reddit.com/r/spicegarden",
            website: "https://www.spicegarden.com",
            googleMaps: "https://maps.google.com/?q=Spice+Garden+Restaurant",
        },
        products: [
            {
                category: "Starters",
                name: "Paneer Tikka",
                image:
                    "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700&q=80",
                price: 249,
            },
            {
                category: "Starters",
                name: "Crispy Corn Chaat",
                image:
                    "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=80",
                price: 199,
            },
            {
                category: "Main Course",
                name: "Butter Chicken",
                image:
                    "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700&q=80",
                price: 399,
            },
            {
                category: "Main Course",
                name: "Dal Makhani",
                image:
                    "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700&q=80",
                price: 279,
            },
            {
                category: "Main Course",
                name: "Lucknowi Biryani",
                image:
                    "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700&q=80",
                price: 349,
            },
            {
                category: "Breads",
                name: "Garlic Naan",
                image:
                    "https://images.unsplash.com/photo-1626200927460-6b8d1d3c1e5f?w=700&q=80",
                price: 79,
            },
            {
                category: "Beverages",
                name: "Masala Chaas",
                image:
                    "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700&q=80",
                price: 89,
            },
            {
                category: "Beverages",
                name: "Virgin Mojito",
                image:
                    "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=700&q=80",
                price: 149,
            },
            {
                category: "Desserts",
                name: "Gulab Jamun",
                image:
                    "https://images.unsplash.com/photo-1601303516361-b1b9a9caf1b7?w=700&q=80",
                price: 99,
            },
            {
                category: "Desserts",
                name: "Rasmalai",
                image:
                    "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700&q=80",
                price: 119,
            },
            {
                category: "Desserts",
                name: "Kesar Kulfi",
                image:
                    "https://images.unsplash.com/photo-1629385697093-eb2c3fdd8c25?w=700&q=80",
                price: 109,
            },
            {
                category: "Starters",
                name: "Tandoori Mushroom",
                image:
                    "https://images.unsplash.com/photo-1626082929543-5bab48504010?w=700&q=80",
                price: 229,
            },
        ],
    },
];

// ---------------------------------------------------------------------------
// Theme palette — premium dark palettes, each with a full aurora gradient
// ---------------------------------------------------------------------------
const THEMES = [
    {
        id: "emerald",
        label: "Emerald",
        swatch: "#34D399",
        stops: ["#022C22", "#064E3B", "#065F46"],
        bg: "from-[#022C22] via-[#064E3B] to-[#065F46]",
        accent: "#34D399",
        accent2: "#6EE7B7",
        accentSoft: "rgba(52,211,153,0.32)",
        text: "text-emerald-300",
        border: "border-emerald-300/25",
    },
    {
        id: "midnight",
        label: "Midnight Luxury",
        swatch: "#F59E0B",
        stops: ["#030712", "#111827", "#1F2937"],
        bg: "from-[#030712] via-[#111827] to-[#1F2937]",
        accent: "#F59E0B",
        accent2: "#FCD34D",
        accentSoft: "rgba(245,158,11,0.32)",
        text: "text-amber-400",
        border: "border-amber-400/25",
    },
    {
        id: "royal",
        label: "Royal Gold",
        swatch: "#FFD166",
        stops: ["#0F172A", "#1E293B", "#334155"],
        bg: "from-[#0F172A] via-[#1E293B] to-[#334155]",
        accent: "#FFD166",
        accent2: "#FFF3C4",
        accentSoft: "rgba(255,209,102,0.32)",
        text: "text-yellow-200",
        border: "border-yellow-200/25",
    },
    {
        id: "crimson",
        label: "Crimson",
        swatch: "#F87171",
        stops: ["#1F0A0A", "#450A0A", "#7F1D1D"],
        bg: "from-[#1F0A0A] via-[#450A0A] to-[#7F1D1D]",
        accent: "#F87171",
        accent2: "#FCA5A5",
        accentSoft: "rgba(248,113,113,0.32)",
        text: "text-red-300",
        border: "border-red-300/25",
    },
    {
        id: "ocean",
        label: "Ocean",
        swatch: "#22D3EE",
        stops: ["#082F49", "#0C4A6E", "#0369A1"],
        bg: "from-[#082F49] via-[#0C4A6E] to-[#0369A1]",
        accent: "#22D3EE",
        accent2: "#67E8F9",
        accentSoft: "rgba(34,211,238,0.32)",
        text: "text-cyan-300",
        border: "border-cyan-300/25",
    },
    {
        id: "gold",
        label: "Gold Luxury",
        swatch: "#FBBF24",
        stops: ["#1C1917", "#44403C", "#78350F"],
        bg: "from-[#1C1917] via-[#44403C] to-[#78350F]",
        accent: "#FBBF24",
        accent2: "#FDE68A",
        accentSoft: "rgba(251,191,36,0.32)",
        text: "text-amber-300",
        border: "border-amber-300/25",
    },
    {
        id: "black",
        label: "Pure Black",
        swatch: "#E4E4E7",
        stops: ["#000000", "#18181B", "#27272A"],
        bg: "from-black via-zinc-900 to-zinc-800",
        accent: "#E4E4E7",
        accent2: "#FFFFFF",
        accentSoft: "rgba(228,228,231,0.25)",
        text: "text-zinc-200",
        border: "border-zinc-300/20",
    },
];

const STORAGE_KEY = "premium-menu-theme";

// Minimum time (ms) the loading screen stays visible, so it doesn't just
// flash on fast connections. Actual hide time is max(minDuration, imageLoad).
const MIN_LOADING_DURATION = 1100;

// ---------------------------------------------------------------------------
// Small deterministic helper — derive a presentational description from
// a name without altering the incoming data shape.
// ---------------------------------------------------------------------------
const deriveDescription = (item) =>
    item.description ??
    `A signature ${item.category.toLowerCase()} preparation, crafted with hand-picked ingredients and finished tableside.`;

// ---------------------------------------------------------------------------
// Loading screen — themed splash shown while the hero image preloads.
// Pure presentational, no business logic; fades out via parent AnimatePresence.
// ---------------------------------------------------------------------------
function LoadingScreen({ theme, restaurantName }) {
    return (
        <motion.div
            key="loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className={`fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br ${theme.bg} overflow-hidden`}
        >
            {/* Ambient glow blobs matching the main atmosphere */}
            <div className="pointer-events-none absolute inset-0">
                <motion.div
                    className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-[100px]"
                    style={{ backgroundColor: theme.accent, opacity: 0.25 }}
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-[100px]"
                    style={{ backgroundColor: theme.accent2, opacity: 0.18 }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
                {/* Rotating ring + centered utensil icon */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                    <motion.span
                        className="absolute inset-0 rounded-full border-2"
                        style={{ borderColor: `${theme.accent}33`, borderTopColor: theme.accent }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
                    />
                    <motion.span
                        className="absolute inset-2 rounded-full border"
                        style={{ borderColor: `${theme.accent2}33`, borderBottomColor: theme.accent2 }}
                        animate={{ rotate: -360 }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                    />
                    <motion.div
                        animate={{ scale: [1, 1.12, 1] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                        style={{ color: theme.accent }}
                    >
                        <FaUtensils size={26} />
                    </motion.div>
                </div>

                <div>
                    <motion.h2
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                        className="text-xl sm:text-2xl font-serif font-semibold tracking-tight text-white"
                    >
                        {restaurantName}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="mt-1.5 text-xs sm:text-sm tracking-[0.25em] uppercase text-white/45"
                    >
                        Preparing the menu
                    </motion.p>
                </div>

                {/* Animated progress dots */}
                <div className="flex items-center gap-2">
                    {[0, 1, 2].map((i) => (
                        <motion.span
                            key={i}
                            className="w-2 h-2 rounded-full"
                            style={{ background: theme.accent }}
                            animate={{ opacity: [0.25, 1, 0.25], scale: [0.85, 1, 0.85] }}
                            transition={{
                                duration: 1.2,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: i * 0.2,
                            }}
                        />
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function MenuPage({ data }) {
    const restaurants = data && data.length ? data : SAMPLE_RESTAURANTS;
    const restaurant = restaurants[0];

    const [theme, setTheme] = useState(THEMES[0]);
    const [paletteOpen, setPaletteOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const paletteRef = useRef(null);

    // Load saved theme on mount
    useEffect(() => {
        try {
            const savedId = window.localStorage.getItem(STORAGE_KEY);
            if (savedId) {
                const found = THEMES.find((t) => t.id === savedId);
                if (found) setTheme(found);
            }
        } catch (e) {
            // localStorage unavailable — silently fall back to default theme
        }
    }, []);

    // Persist theme on change
    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, theme.id);
        } catch (e) {
            // ignore write errors (private browsing, etc.)
        }
    }, [theme]);

    // Loading screen: hide once the hero image has preloaded AND the
    // minimum "brand moment" duration has elapsed, whichever is later.
    // Falls back gracefully if the image fails to load or is missing.
    useEffect(() => {
        let isMounted = true;
        const startedAt = Date.now();

        const finishLoading = () => {
            if (!isMounted) return;
            const elapsed = Date.now() - startedAt;
            const remaining = Math.max(MIN_LOADING_DURATION - elapsed, 0);
            setTimeout(() => {
                if (isMounted) setIsLoading(false);
            }, remaining);
        };

        if (restaurant?.image) {
            const preloadImg = new Image();
            preloadImg.src = restaurant.image;
            preloadImg.onload = finishLoading;
            preloadImg.onerror = finishLoading;
            // Safety net in case neither event fires for some reason
            const fallback = setTimeout(finishLoading, 4000);
            return () => {
                isMounted = false;
                clearTimeout(fallback);
            };
        } else {
            finishLoading();
        }

        return () => {
            isMounted = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Lock background scroll while the loading screen is visible
    useEffect(() => {
        if (isLoading) {
            const prevOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            return () => {
                document.body.style.overflow = prevOverflow;
            };
        }
    }, [isLoading]);

    // Scroll listener for "scroll to top" button
    useEffect(() => {
        const onScroll = () => setShowScrollTop(window.scrollY > 400);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close palette when clicking outside
    useEffect(() => {
        const onClick = (e) => {
            if (paletteRef.current && !paletteRef.current.contains(e.target)) {
                setPaletteOpen(false);
            }
        };
        document.addEventListener("mousedown", onClick);
        return () => document.removeEventListener("mousedown", onClick);
    }, []);

    const categories = useMemo(() => {
        const set = new Set(restaurant.products.map((p) => p.category));
        return ["All", ...Array.from(set)];
    }, [restaurant]);

    const filteredProducts = useMemo(() => {
        return restaurant.products.filter((p) => {
            const matchesCategory =
                activeCategory === "All" || p.category === activeCategory;
            const matchesSearch = p.name
                .toLowerCase()
                .includes(search.trim().toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [restaurant, activeCategory, search]);

    // Data-driven social links: renders whatever platforms are present in
    // restaurant.social, in a sensible preferred order, with any unknown
    // key still rendering (generic globe icon) instead of being dropped.
    const socialLinks = useMemo(() => {
        const entries = Object.entries(restaurant.social || {}).filter(
            ([, url]) => !!url
        );
        entries.sort(([a], [b]) => {
            const ia = SOCIAL_ORDER.indexOf(a.toLowerCase());
            const ib = SOCIAL_ORDER.indexOf(b.toLowerCase());
            const ra = ia === -1 ? SOCIAL_ORDER.length : ia;
            const rb = ib === -1 ? SOCIAL_ORDER.length : ib;
            return ra - rb;
        });
        return entries.map(([key, url]) => ({ key, url, ...getSocialMeta(key) }));
    }, [restaurant]);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    const primaryWhatsapp =
        restaurant.social?.whatsapp || restaurant.social?.Whatsapp;

    return (
        <>
            <AnimatePresence>
                {isLoading && (
                    <LoadingScreen theme={theme} restaurantName={restaurant.companyName} />
                )}
            </AnimatePresence>

            <div
                className={`relative min-h-screen w-full bg-gradient-to-br ${theme.bg} transition-colors duration-[1200ms] ease-in-out font-sans text-white overflow-x-hidden`}
            >
                {/* ============================================================= */}
                {/* Layered atmosphere: aurora blobs + mesh glow + noise texture   */}
                {/* ============================================================= */}
                <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
                    <motion.div
                        className="absolute -top-40 -left-40 w-[32rem] h-[32rem] rounded-full blur-[110px]"
                        style={{ backgroundColor: theme.accent, opacity: 0.22 }}
                        animate={{ x: [0, 40, -20, 0], y: [0, 30, -10, 0] }}
                        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                        className="absolute top-1/3 -right-40 w-[28rem] h-[28rem] rounded-full blur-[110px]"
                        style={{ backgroundColor: theme.accent2, opacity: 0.16 }}
                        animate={{ x: [0, -30, 20, 0], y: [0, -20, 30, 0] }}
                        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                        className="absolute bottom-0 left-1/4 w-[26rem] h-[26rem] rounded-full blur-[110px]"
                        style={{ backgroundColor: theme.accent, opacity: 0.14 }}
                        animate={{ x: [0, 25, -25, 0], y: [0, -15, 15, 0] }}
                        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.55)_100%)]" />
                    <div
                        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
                        style={{
                            backgroundImage:
                                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                        }}
                    />
                    <div className={`absolute bottom-0 left-0 w-full h-72 ${theme.bg} z-[1]`} />
                </div>

                {/* ============================================================= */}
                {/* Hero header                                                    */}
                {/* ============================================================= */}
                <header className="relative z-10">
                    <div className="relative h-[46vh] sm:h-[52vh] min-h-[300px] sm:min-h-[360px] w-full overflow-hidden">
                        <motion.img
                            src={restaurant.image}
                            alt={restaurant.companyName}
                            className="absolute inset-0 w-full h-full object-cover"
                            initial={{ scale: 1.15, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1.4, ease: "easeOut" }}
                        />
                        {/* Base top-to-bottom darkening */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-black/25" />
                        {/* Extra deep shade concentrated at the very bottom, where the
                glass card overlaps the image, so text/edges stay legible */}
                        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/70 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-black/40" />
                        <div
                            className="absolute inset-0 opacity-40"
                            style={{
                                background: `radial-gradient(ellipse at 50% 100%, ${theme.accentSoft}, transparent 70%)`,
                            }}
                        />
                    </div>

                    <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-24 sm:-mt-32 relative">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
                            className={`rounded-[1.5rem] sm:rounded-[2rem] border ${theme.border} bg-white/[0.06] backdrop-blur-2xl shadow-2xl p-5 sm:p-8 lg:p-10`}
                            style={{ boxShadow: `0 30px 90px -30px ${theme.accentSoft}` }}
                        >
                            <div className="flex flex-col sm:flex-row sm:items-end gap-5 sm:gap-6">
                                <div className="flex items-center gap-4">
                                    <div
                                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border shrink-0"
                                        style={{ borderColor: theme.accentSoft }}
                                    >
                                        <img
                                            src={restaurant.image}
                                            alt=""
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="hidden sm:block h-16 w-px bg-white/10" />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight leading-tight break-words">
                                        {restaurant.companyName}
                                    </h1>

                                </div>
                            </div>

                            {/* Contact row */}
                            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                                {restaurant.mobile && (
                                    <a
                                        href={`tel:${restaurant.mobile}`}
                                        className="flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                                    >
                                        <FaPhone className={theme.text} /> {restaurant.mobile}
                                    </a>
                                )}
                                {restaurant.email && (
                                    <a
                                        href={`mailto:${restaurant.email}`}
                                        className="flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-white/5 border border-white/10 hover:bg-white/10 transition-colors max-w-full truncate"
                                    >
                                        <FaEnvelope className={theme.text} />
                                        <span className="truncate">{restaurant.email}</span>
                                    </a>
                                )}
                            </div>

                            {/* Social row — handles any number/kind of platforms present
                    in `restaurant.social`, rendered as compact glass icon
                    buttons so 2 links or 20 links both look intentional. */}
                            {socialLinks.length > 0 && (
                                <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2 sm:gap-2.5">
                                    <span className="text-[11px] font-semibold tracking-wider uppercase text-white/40 mr-1">
                                        Connect with us:
                                    </span>
                                    {socialLinks.map(({ key, url, Icon, label, color }) => (
                                        <a
                                            key={key}
                                            href={url}
                                            target="_blank"
                                            rel="noreferrer"
                                            title={label}
                                            aria-label={label}
                                            className="group/social relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-transparent"
                                            style={{ color: color || theme.accent }}
                                            onMouseEnter={(e) => {
                                                if (color) {
                                                    e.currentTarget.style.backgroundColor = `${color}22`;
                                                    e.currentTarget.style.boxShadow = `0 0 16px 1px ${color}55`;
                                                } else {
                                                    e.currentTarget.style.boxShadow = `0 0 16px 1px ${theme.accentSoft}`;
                                                }
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = "";
                                                e.currentTarget.style.boxShadow = "";
                                            }}
                                        >
                                            <Icon className="text-sm sm:text-base" />
                                        </a>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    </div>
                </header>

                {/* ============================================================= */}
                {/* Section heading                                                */}
                {/* ============================================================= */}
                <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 mt-12 sm:mt-14 mb-6 sm:mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p
                            className="text-xs font-semibold tracking-[0.3em] uppercase mb-2"
                            style={{ color: theme.accent }}
                        >
                            Curated Selection
                        </p>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-semibold tracking-tight">
                            <span
                                className="bg-clip-text text-transparent"
                                style={{
                                    backgroundImage: `linear-gradient(90deg, #fff, ${theme.accent2})`,
                                }}
                            >
                                The Menu
                            </span>
                        </h2>
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: 64 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="h-[3px] rounded-full mt-4"
                            style={{ background: theme.accent }}
                        />
                    </motion.div>
                </div>

                {/* ============================================================= */}
                {/* Category tabs — sliding indicator                              */}
                {/* ============================================================= */}
                <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-8">
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
                        {categories.map((cat) => {
                            const active = cat === activeCategory;
                            return (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`relative shrink-0 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-300 ${active ? "text-black" : "text-white/65 hover:text-white"
                                        }`}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="category-indicator"
                                            className="absolute inset-0 rounded-full"
                                            style={{
                                                background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`,
                                                boxShadow: `0 0 26px 2px ${theme.accentSoft}`,
                                            }}
                                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                                        />
                                    )}
                                    {!active && (
                                        <span className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.03]" />
                                    )}
                                    <span className="relative">{cat}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* ============================================================= */}
                {/* Menu grid                                                      */}
                {/* ============================================================= */}
                <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-28">
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.length === 0 ? (
                            <motion.p
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-center text-white/50 py-20"
                            >
                                No dishes match your search.
                            </motion.p>
                        ) : (
                            <motion.div
                                layout
                                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6"
                            >
                                {filteredProducts.map((item, idx) => (
                                    <motion.div
                                        layout
                                        key={`${item.name}-${idx}`}
                                        initial={{ opacity: 0, y: 28 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -12 }}
                                        transition={{ duration: 0.45, delay: idx * 0.04 }}
                                        whileHover={{ y: -8 }}
                                        className="group relative rounded-[1.75rem] p-[1.5px] overflow-hidden"
                                        style={{
                                            background: `linear-gradient(150deg, ${theme.accentSoft}, transparent 55%, ${theme.accentSoft})`,
                                        }}
                                    >
                                        <div
                                            className="relative h-full rounded-[1.7rem] bg-white/[0.05] backdrop-blur-2xl border border-white/10 overflow-hidden flex flex-col transition-shadow duration-300"
                                            style={{
                                                boxShadow: "0 18px 45px -20px rgba(0,0,0,0.6)",
                                            }}
                                        >
                                            <div className="relative h-40 sm:h-44 overflow-hidden">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.15]"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                                                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />

                                                <span
                                                    className="absolute top-3 left-3 text-[10px] sm:text-[11px] font-semibold px-2.5 sm:px-3 py-1 rounded-full backdrop-blur-md max-w-[65%] truncate"
                                                    style={{
                                                        background: "rgba(0,0,0,0.5)",
                                                        color: theme.accent,
                                                        border: `1px solid ${theme.accentSoft}`,
                                                    }}
                                                >
                                                    {item.category}
                                                </span>
                                            </div>

                                            <div className="p-4 sm:p-5 flex flex-col gap-2 flex-1">
                                                <h3 className="font-medium text-sm sm:text-base lg:text-lg leading-snug">
                                                    {item.name}
                                                </h3>
                                                <p className="text-xs text-white/45 leading-relaxed line-clamp-2">
                                                    {deriveDescription(item)}
                                                </p>
                                                <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                                                    <span
                                                        className="text-base sm:text-lg font-semibold tracking-tight shrink-0"
                                                        style={{ color: theme.accent }}
                                                    >
                                                        ₹{item.price}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>

                {/* ============================================================= */}
                {/* Floating buttons — bottom right                                */}
                {/* ============================================================= */}
                <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-col gap-3 items-end">
                    <AnimatePresence>
                        {showScrollTop && (
                            <motion.button
                                initial={{ opacity: 0, scale: 0.6 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.6 }}
                                onClick={scrollToTop}
                                className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center backdrop-blur-2xl border border-white/10 bg-white/10 shadow-lg hover:scale-110 transition-transform overflow-hidden"
                                aria-label="Scroll to top"
                            >
                                <FaArrowUp />
                            </motion.button>
                        )}
                    </AnimatePresence>
                    {/* {restaurant.mobile && (
                        <motion.a
                            href={`tel:${restaurant.mobile}`}
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                            className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform overflow-hidden"
                            style={{ background: theme.accent, color: "#0B0B0F" }}
                            aria-label="Call restaurant"
                        >
                            <FaPhone />
                        </motion.a>
                    )}
                    {primaryWhatsapp && (
                        <motion.a
                            href={primaryWhatsapp}
                            target="_blank"
                            rel="noreferrer"
                            animate={{ y: [0, -6, 0] }}
                            transition={{
                                duration: 3.4,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 0.4,
                            }}
                            className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center bg-green-500 text-white shadow-lg hover:scale-110 transition-transform overflow-hidden"
                            aria-label="WhatsApp restaurant"
                        >
                            <FaWhatsapp />
                        </motion.a>
                    )} */}
                </div>

                {/* ============================================================= */}
                {/* Floating theme customizer — bottom left                       */}
                {/* ============================================================= */}
                <div ref={paletteRef} className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-30">
                    <AnimatePresence>
                        {paletteOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 16, scale: 0.92 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 16, scale: 0.92 }}
                                transition={{ duration: 0.25 }}
                                className="absolute bottom-16 left-0 w-[calc(100vw-2rem)] max-w-72 rounded-2xl border border-white/10 bg-black/70 backdrop-blur-2xl shadow-2xl p-4"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-sm font-semibold text-white/85">
                                        Theme Customizer
                                    </span>
                                    <button
                                        onClick={() => setPaletteOpen(false)}
                                        className="text-white/40 hover:text-white transition-colors"
                                        aria-label="Close theme palette"
                                    >
                                        <FaTimes size={12} />
                                    </button>
                                </div>
                                <div className="flex flex-col gap-2">
                                    {THEMES.map((t) => {
                                        const selected = theme.id === t.id;
                                        return (
                                            <button
                                                key={t.id}
                                                onClick={() => {
                                                    setTheme(t);
                                                    setPaletteOpen();
                                                }
                                                }
                                                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 border transition-all duration-300 ${selected
                                                    ? "border-white/20 bg-white/10"
                                                    : "border-transparent hover:bg-white/5"
                                                    }`}
                                            >
                                                <span
                                                    className="w-9 h-9 rounded-lg shrink-0 border border-white/10"
                                                    style={{
                                                        background: `linear-gradient(135deg, ${t.stops[0]}, ${t.stops[1]}, ${t.stops[2]})`,
                                                    }}
                                                />
                                                <span className="flex-1 text-left text-sm text-white/80">
                                                    {t.label}
                                                </span>
                                                <span
                                                    className={`w-2.5 h-2.5 rounded-full transition-opacity ${selected ? "opacity-100" : "opacity-0"
                                                        }`}
                                                    style={{ background: t.accent }}
                                                />
                                            </button>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <button
                        onClick={() => {
                            setPaletteOpen((v) => !v);
                        }}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg backdrop-blur-2xl border border-white/10 hover:scale-110 transition-transform"
                        style={{
                            background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`,
                            color: "#0B0B0F",
                        }}
                        aria-label="Open theme palette"
                    >
                        <FaPalette size={18} />
                    </button>
                </div>

                <style>{`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
        `}</style>
            </div>
        </>
    );
}