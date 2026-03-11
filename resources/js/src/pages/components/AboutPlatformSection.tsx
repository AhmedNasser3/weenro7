// components/AboutPlatformSection.tsx
import React from "react";

const AboutPlatformSection: React.FC = () => {
    return (
        <section className="about-platform" aria-labelledby="platform-title">
            <div className="container">
                <div className="platform-content">
                    <h2 id="platform-title">تعرف على منصة وين أروح</h2>

                    <p>
                        وين أروح منصة تساعدك على اكتشاف أفضل الأماكن والتجارب
                        والأنشطة في الكويت.
                        <br className="mobile-only" />
                        توفر المنصة دليلاً شاملاً للمطاعم والمقاهي والأماكن
                        السياحية والأنشطة الترفيهية،
                        <br className="mobile-only" />
                        كما تساعدك أدوات ذكية على ترتيب يومك أو رحلتك حسب
                        اهتماماتك ووقتك وميزانيتك.
                    </p>

                    <a
                        href="/about"
                        className="btn-primary"
                        aria-label="تعرف على المنصة"
                    >
                        تعرف على المنصة
                    </a>
                </div>
            </div>
        </section>
    );
};

export default AboutPlatformSection;
