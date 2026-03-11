// ✅ الصحيح - React imports أولاً
import { useState } from "react";
import { FaHome, FaUserAlt } from "react-icons/fa";
import { VscListFlat } from "react-icons/vsc";
import { IoIosArrowDown } from "react-icons/io";
import { HiLogin } from "react-icons/hi";
import { LuUserRoundPlus } from "react-icons/lu";
import { IoSettings } from "react-icons/io5";
import { BsTable } from "react-icons/bs";
import { MdCallMade } from "react-icons/md";
import { FaCircleQuestion } from "react-icons/fa6";
import "../../assets/scss/layouts/navbar.scss";
import logo from "../../assets/imgs/weenroo7.png";
import "../../assets/scss/pages/Home.scss";

const Navbar: React.FC = () => {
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
    // باقي الكود كما هو...

    const [isRotated, setIsRotated] = useState(false);
    const [dropdowns, setDropdowns] = useState<{ [key: string]: boolean }>({});
    const [showSettingModel, setShowSettingModel] = useState(false);

    // بيانات وهمية للمستخدم
    const user = {
        name: "AR",
        role: "center_owner",
        role_id: 1,
    };

    const handleOpenSettingModel = () => {
        setShowSettingModel(true);
    };

    const handleClosedSettingModel = () => {
        setShowSettingModel(false);
    };

    const toggleDropdown = (key: string) => {
        setDropdowns((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const closeAllDropdowns = () => {
        setDropdowns({});
    };

    const handleLogout = () => {
        window.location.href = "/";
    };

    const getDashboardPath = () => {
        if (!user) return "/user-dashboard";
        if (user.role_id == null) {
            return "/teacher-dashboard";
        }
        if (
            user.role_id === 1 ||
            user.role === "center_owner" ||
            user.role === "admin"
        ) {
            return "/center-dashboard";
        }
        return "/user-dashboard";
    };

    const dashboardPath = getDashboardPath();
    const isCenterOwner = dashboardPath === "/center-dashboard";
    const isStudentOrOther = dashboardPath === "/user-dashboard";

    return (
        <div className="weenMainWrapper">
            <header className="weenTopNav">
                <div className="weenMaxContainer weenNavContainer">
                    <div className="weenNavContent">
                        <div className="weenLogo">
                            <a href="/">
                                <img src={logo} alt="Ween Aro7" />
                            </a>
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
        </div>
    );
};

export default Navbar;
