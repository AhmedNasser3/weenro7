// pages/HomePage.tsx - الكود الكامل محدث مع Mobile Actions جمب الـ hamburger
import React, { useState } from "react";
import logo from "../../assets/imgs/weenroo7.png";
import Home from "./Home";
import "../../assets/scss/pages/Home.scss";
import AboutPlatformSection from "./components/AboutPlatformSection";

const HomePage: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Country selector states
    const [isCountryMenuOpen, setIsCountryMenuOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState("الكويت");
    const [isMobileCountryDropdownOpen, setIsMobileCountryDropdownOpen] =
        useState(false);

    // Modal states
    const [showCountryModal, setShowCountryModal] = useState(false);
    const [showPlannerModal, setShowPlannerModal] = useState(false);
    const [showDiscoverModal, setShowDiscoverModal] = useState(false);
    const [currentCountryModal, setCurrentCountryModal] = useState("");

    const countries = [
        { code: "kw", name: "الكويت", short: "KWT", flag: "🇰🇼" },
        { code: "sa", name: "السعودية", short: "KSA", flag: "🇸🇦" },
        { code: "ae", name: "الإمارات", short: "UAE", flag: "🇦🇪" },
        { code: "qa", name: "قطر", short: "QAT", flag: "🇶🇦" },
        { code: "om", name: "عمان", short: "OMN", flag: "🇴🇲" },
        { code: "bh", name: "البحرين", short: "BHR", flag: "🇧🇭" },
    ];

    const trendingPlaces = [
        {
            id: 1,
            name: "مطاعم",
            type: "مطاعم",
            hasDiscount: true,
            discountText: "خصم 20%",
        },
        { id: 2, name: "مقاهي", type: "مقاهي", hasDiscount: false },
        {
            id: 3,
            name: "شواطئ",
            type: "شواطئ",
            hasDiscount: true,
            discountText: "خصم 10%",
        },
        { id: 4, name: "أنشطة", type: "أنشطة", hasDiscount: false },
    ];

    const experiences = [
        { id: 1, name: "جت سكي", hasDiscount: true, discountText: "خصم 15%" },
        { id: 2, name: "يخت", hasDiscount: false },
        { id: 3, name: "قفز مظلي", hasDiscount: true, discountText: "خصم 5%" },
        { id: 4, name: "رحلات بحرية", hasDiscount: false },
    ];

    const navLinks = [
        { id: "weenHome", label: "الرئيسية" },
        { id: "weenPlaces", label: "أماكن" },
        { id: "weenExperiences", label: "تجارب" },
        { id: "weenPlanner", label: "رتب رحلتي" },
        { id: "weenVip", label: "VIP" },
        { id: "weenMagazine", label: "مجلة" },
    ];

    const handleCountrySelect = (country: string, code: string) => {
        if (code === "kw") {
            setSelectedCountry(country);
        } else {
            setCurrentCountryModal(country);
            setShowCountryModal(true);
        }
        setIsCountryMenuOpen(false);
        setIsMobileCountryDropdownOpen(false);
    };

    const handleWhatsApp = () => {
        const phone = "96565116669";
        const msg = encodeURIComponent(
            `أرغب في الاستثمار في Ween Aro7 - ${currentCountryModal}`,
        );
        window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
        setShowCountryModal(false);
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const handlePlannerClick = () => {
        setShowPlannerModal(true);
    };

    const handleDiscoverClick = () => {
        setShowDiscoverModal(true);
    };

    return (
        <div className="weenMainWrapper">
            {/* Header */}
            <header className="weenTopNav">
                <div className="weenMaxContainer weenNavContainer">
                    <div className="weenNavContent">
                        <div className="weenLogo">
                            <img src={logo} alt="Ween Aro7" />
                        </div>

                        <nav className="weenMainMenu">
                            {navLinks.map((link) => (
                                <a
                                    key={link.id}
                                    href={`#${link.id}`}
                                    className="weenMenuLink"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>

                        {/* Desktop Actions */}
                        <div className="weenNavActionsDesktop">
                            <div className="weenQuickSearch">ابحث...</div>

                            {/* Country Selector - Desktop */}
                            <div className="weenCountrySelector">
                                <button
                                    className="weenCountryBtn"
                                    onClick={() =>
                                        setIsCountryMenuOpen(!isCountryMenuOpen)
                                    }
                                >
                                    {
                                        countries.find(
                                            (c) => c.name === selectedCountry,
                                        )?.flag
                                    }{" "}
                                    {}
                                    <span className="weenDropdownArrow" />
                                </button>

                                {isCountryMenuOpen && (
                                    <div className="weenCountryDropdown">
                                        {countries.map((country) => (
                                            <button
                                                key={country.code}
                                                className="weenCountryOption"
                                                onClick={() =>
                                                    handleCountrySelect(
                                                        country.name,
                                                        country.code,
                                                    )
                                                }
                                            >
                                                {country.name}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <button className="weenLangToggle">EN</button>
                            <button className="weenLoginBtn">
                                <a href="/signup">تسجيل الدخول</a>
                            </button>
                        </div>

                        {/* MOBILE ACTIONS - الجديد جمب الـ hamburger */}
                        <div className="weenMobileActions">
                            <button className="weenMobileLangToggle">EN</button>
                            <button className="weenMobileLoginBtn">
                                تسجيل الدخول
                            </button>

                            {/* Mobile Country Selector */}
                            <div className="weenMobileCountrySelector">
                                <button
                                    className="weenMobileCountryBtn"
                                    onClick={() =>
                                        setIsMobileCountryDropdownOpen(
                                            !isMobileCountryDropdownOpen,
                                        )
                                    }
                                >
                                    {
                                        countries.find(
                                            (c) => c.name === selectedCountry,
                                        )?.flag
                                    }{" "}
                                    {}
                                    <span className="weenDropdownArrow" />
                                </button>

                                {isMobileCountryDropdownOpen && (
                                    <div className="weenMobileCountryDropdown">
                                        {countries.map((country) => (
                                            <button
                                                key={country.code}
                                                className={`weenMobileCountryOptionSquare ${
                                                    selectedCountry ===
                                                    country.name
                                                        ? "active"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleCountrySelect(
                                                        country.name,
                                                        country.code,
                                                    )
                                                }
                                            >
                                                <div className="weenCountrySquareFlag">
                                                    {country.flag}
                                                </div>
                                                <div className="weenCountrySquareInfo">
                                                    <span className="weenShort">
                                                        {country.short}
                                                    </span>
                                                    <span className="weenName">
                                                        {country.name}
                                                    </span>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Mobile Toggle */}
                        <button
                            className="weenMobileToggle"
                            onClick={toggleMobileMenu}
                            aria-label="قائمة التنقل"
                        >
                            <span
                                className={`weenHamburgerLine line1 ${isMobileMenuOpen ? "open" : ""}`}
                            />
                            <span
                                className={`weenHamburgerLine line2 ${isMobileMenuOpen ? "open" : ""}`}
                            />
                            <span
                                className={`weenHamburgerLine line3 ${isMobileMenuOpen ? "open" : ""}`}
                            />
                        </button>

                        {isMobileMenuOpen && (
                            <div
                                className="weenMobileOverlay"
                                onClick={toggleMobileMenu}
                            />
                        )}
                    </div>
                </div>

                {/* Mobile Menu - Navigation فقط */}
                <div
                    className={`weenMobileMenu ${isMobileMenuOpen ? "open" : ""}`}
                >
                    <div className="weenMobileMenuInner">
                        {navLinks.map((link) => (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                className="weenMobileMenuLink"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.label}
                            </a>
                        ))}

                        {/* Mobile Menu Actions */}
                        <div className="weenMobileMenuActions">
                            <button className="weenMobileLangToggle">EN</button>
                            <button className="weenMobileLoginBtn">
                                تسجيل الدخول
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* حذف الـ Mobile Country Bar - مش محتاجينه دلوقتي */}

            {/* Hero Section */}
            <section id="weenHome" className="weenHeroZone">
                <div className="weenHeroBg" />
                <div className="weenHeroShade" />

                <div className="weenMaxContainer weenHeroContainer">
                    <div className="weenHeroCore">
                        <h1 className="weenHeroHeadline">
                            وين تبي تروح اليوم؟
                        </h1>

                        <p className="weenHeroTagline">
                            اكتشف أفضل الأماكن والتجارب في {selectedCountry}
                            <br />
                            ابحث واستمتع بتجربة فريدة اليوم.
                        </p>

                        <div className="weenHeroButtons">
                            <button
                                className="weenMainBtn"
                                onClick={handleDiscoverClick}
                            >
                                اكتشف الأماكن
                            </button>
                            <button
                                className="weenAltBtn"
                                onClick={handlePlannerClick}
                            >
                                رتب رحلتي
                            </button>
                        </div>

                        <div className="weenHeroSearchBox">
                            <input
                                type="text"
                                placeholder="ابحث عن مطاعم، مقاهي، أنشطة، أماكن…"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="weenSearchField"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <div className="weenInnerZone">
                <Home />
            </div>

            {/* Trending Places */}
            <section id="weenPlaces" className="weenBlockZone weenHotSpots">
                <div className="weenMaxContainer weenBlockContainer">
                    <h2 className="weenBlockTitle">الأماكن الأكثر زيارة</h2>

                    <div className="weenCardMatrix">
                        {trendingPlaces.map((place) => (
                            <div
                                key={place.id}
                                className="weenCard weenSpotCard"
                            >
                                <div className="weenCardVisual placeholderBg">
                                    <div className="weenCardIcon">
                                        <img
                                            src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/699168172.jpg?k=ff59a00e448a749ccb5758370192f07a00b0e2bf2c526bbdab748bad9b30e00f&o="
                                            alt=""
                                        />
                                    </div>

                                    {place.hasDiscount && (
                                        <div className="weenDealTag">
                                            {place.discountText ?? "خصم"}
                                        </div>
                                    )}
                                </div>

                                <div className="weenCardBody">
                                    <h3 className="weenCardHeading">
                                        {place.name}
                                    </h3>
                                    <div className="weenCardLabel">
                                        {place.type}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experiences */}
            <section
                id="weenExperiences"
                className="weenBlockZone weenAdventureZone"
            >
                <div className="weenMaxContainer weenBlockContainer">
                    <h2 className="weenBlockTitle">تجارب لا تفوت</h2>

                    <div className="weenCardMatrix">
                        {experiences.map((exp) => (
                            <div
                                key={exp.id}
                                className="weenCard weenAdventureCard"
                            >
                                <div className="weenCardVisual placeholderBg">
                                    <div className="weenCardIcon">
                                        <img
                                            src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/699168172.jpg?k=ff59a00e448a749ccb5758370192f07a00b0e2bf2c526bbdab748bad9b30e00f&o="
                                            alt=""
                                        />
                                    </div>

                                    {exp.hasDiscount && (
                                        <div className="weenDealTag">
                                            {exp.discountText ?? "خصم"}
                                        </div>
                                    )}
                                </div>

                                <div className="weenCardBody">
                                    <h3 className="weenCardHeading">
                                        {exp.name}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <AboutPlatformSection />

            {/* Footer */}
            <footer className="weenFooterZone">
                <div className="weenMaxContainer weenFooterContainer">
                    <p>© 2026 Ween Aro7. جميع الحقوق محفوظة.</p>
                </div>
            </footer>

            {/* Discover Places Modal */}
            {showDiscoverModal && (
                <div
                    className="weenModalOverlay"
                    onClick={() => setShowDiscoverModal(false)}
                >
                    <div
                        className="weenModal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="weenModalContent">
                            <div className="weenDiscoverEmoji">😊</div>
                            <h3 className="weenModalTitle">قريباً!</h3>
                            <p className="weenModalText">
                                قسم اكتشاف الأماكن قيد التطوير بكل سرعة،
                                <br />
                                استعد لتجربة رائعة قريباً 🤩
                            </p>
                            <button
                                className="weenMainBtn weenBigBtn"
                                onClick={() => setShowDiscoverModal(false)}
                            >
                                تمام، شكراً!
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Country Coming Soon Modal */}
            {showCountryModal && (
                <div
                    className="weenModalOverlay"
                    onClick={() => setShowCountryModal(false)}
                >
                    <div
                        className="weenModal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="weenModalContent">
                            <h3 className="weenModalTitle">
                                {
                                    countries.find(
                                        (c) => c.name === currentCountryModal,
                                    )?.flag
                                }{" "}
                                {currentCountryModal}
                            </h3>
                            <p className="weenModalText">
                                قريباً متاح في هذه الدولة، إذا كنت مستثمر تواصل
                                معنا عبر الواتساب.
                            </p>
                            <button
                                className="weenMainBtn weenWhatsAppBtn"
                                onClick={handleWhatsApp}
                            >
                                تواصل عبر الواتساب
                            </button>
                            <button
                                className="weenCloseBtn"
                                onClick={() => setShowCountryModal(false)}
                            >
                                إغلاق
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* AI Planner Modal */}
            {showPlannerModal && (
                <div
                    className="weenModalOverlay"
                    onClick={() => setShowPlannerModal(false)}
                >
                    <div
                        className="weenModal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="weenModalContent">
                            <h3 className="weenModalTitle">
                                خل الذكاء الصناعي يرتب رحلتك
                            </h3>
                            <p className="weenModalText">
                                ميزة التخطيط الذكي قيد التطوير قريباً ستكون
                                متاحة لتخطيط رحلاتك بكل سهولة.
                            </p>
                            <button
                                className="weenMainBtn weenBigBtn"
                                onClick={() => setShowPlannerModal(false)}
                            >
                                فهمت، شكراً
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HomePage;
