import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../layouts/navbar";

const AboutPage: React.FC = () => {
    return (
        <>
            <Navbar />
            <div className="aboutWainAroohPage">
                {/* Hero Section */}
                <section className="heroAboutSection">
                    <div className="pageContainer">
                        <h1 className="heroMainTitle">عن منصة وين أروح</h1>
                    </div>
                </section>

                {/* تعريف المنصة */}
                <section className="platformDefinitionSection">
                    <div className="pageContainer">
                        <div className="contentWrapper">
                            <h2 className="sectionMainTitle">تعريف المنصة</h2>
                            <p className="sectionParagraph">
                                وين أروح منصة رقمية تهدف إلى مساعدة المستخدمين
                                على اكتشاف الأماكن والتجارب والأنشطة في الكويت
                                بطريقة سهلة وممتعة.
                            </p>
                            <p className="sectionParagraph">
                                تم إنشاء المنصة لتكون دليلاً شاملاً يضم أفضل
                                المطاعم والمقاهي والأماكن السياحية والأنشطة
                                الترفيهية في مختلف مناطق الكويت، مع معلومات
                                واضحة تساعد المستخدم على اختيار المكان المناسب.
                            </p>
                            <p className="sectionParagraph">
                                سواء كنت تبحث عن مطعم لتجربة جديدة، أو مقهى
                                لقضاء وقت هادئ، أو نشاط ترفيهي مع الأصدقاء أو
                                العائلة، توفر لك منصة وين أروح مجموعة متنوعة من
                                الخيارات التي تناسب جميع الأذواق.
                            </p>
                        </div>
                    </div>
                </section>

                {/* اكتشف الأماكن بسهولة */}
                <section className="easyDiscoverySection">
                    <div className="pageContainer">
                        <div className="contentWrapper">
                            <h2 className="sectionMainTitle">
                                اكتشف الأماكن بسهولة
                            </h2>
                            <p className="sectionParagraph">
                                تتيح منصة وين أروح للمستخدمين استكشاف الأماكن في
                                الكويت بطريقة سهلة وسريعة.
                            </p>
                            <p className="sectionParagraph">
                                يمكنك البحث عن المطاعم والمقاهي والأنشطة
                                والأماكن السياحية، مع إمكانية مشاهدة الصور
                                والمعلومات والتقييمات التي تساعدك على اختيار
                                المكان المناسب.
                            </p>
                            <p className="sectionParagraph">
                                كما يمكن تصفح الأماكن حسب الفئة مثل:
                            </p>
                            <div className="categoriesGrid">
                                <div className="gridCategoryItem">مطاعم</div>
                                <div className="gridCategoryItem">مقاهي</div>
                                <div className="gridCategoryItem">أنشطة</div>
                                <div className="gridCategoryItem">
                                    أماكن سياحية
                                </div>
                                <div className="gridCategoryItem">
                                    أماكن ترفيهية
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* تجارب وأنشطة مميزة */}
                <section className="uniqueExperiencesSection">
                    <div className="pageContainer">
                        <div className="contentWrapper">
                            <h2 className="sectionMainTitle">
                                تجارب وأنشطة مميزة
                            </h2>
                            <p className="sectionParagraph">
                                إلى جانب استكشاف الأماكن، توفر منصة وين أروح
                                إمكانية اكتشاف مجموعة متنوعة من التجارب والأنشطة
                                في الكويت.
                            </p>
                            <p className="sectionParagraph">
                                يمكنك العثور على أنشطة مثل:
                            </p>
                            <div className="activitiesGrid">
                                <div className="gridActivityItem">
                                    <span>الرحلات البحرية</span>
                                </div>
                                <div className="gridActivityItem">
                                    <span>تجارب اليخوت</span>
                                </div>
                                <div className="gridActivityItem">
                                    <span>الأنشطة البحرية</span>
                                </div>
                                <div className="gridActivityItem">
                                    <span>الأنشطة الترفيهية</span>
                                </div>
                                <div className="gridActivityItem">
                                    <span>المغامرات</span>
                                </div>
                            </div>
                            <p className="infoHighlightText">
                                كل تجربة تحتوي على معلومات واضحة مثل: الوصف،
                                الموقع، المدة، السعر التقريبي
                            </p>
                        </div>
                    </div>
                </section>

                {/* ترتيب الرحلات باستخدام الذكاء الصناعي */}
                <section className="aiTripPlannerSection">
                    <div className="pageContainer">
                        <div className="contentWrapper">
                            <h2 className="sectionMainTitle">
                                ترتيب الرحلات باستخدام الذكاء الصناعي
                            </h2>
                            <p className="sectionParagraph">
                                توفر منصة وين أروح أداة ذكية تساعد المستخدم على
                                ترتيب يومه أو رحلته بسهولة.
                            </p>
                            <div className="aiFeaturesGrid">
                                <div className="gridFeatureItem">اهتماماتك</div>
                                <div className="gridFeatureItem">
                                    نوع الرحلة
                                </div>
                                <div className="gridFeatureItem">
                                    الوقت المتاح
                                </div>
                                <div className="gridFeatureItem">الميزانية</div>
                            </div>
                            <p className="sectionParagraph">
                                وبناءً على هذه المعلومات تقوم المنصة باقتراح
                                برنامج رحلة يناسبك ويضم أفضل الأماكن والأنشطة في
                                الكويت.
                            </p>
                        </div>
                    </div>
                </section>

                {/* دليل شامل */}
                <section className="comprehensiveGuideSection">
                    <div className="pageContainer">
                        <div className="contentWrapper">
                            <h2 className="sectionMainTitle">
                                دليل شامل لاكتشاف الكويت
                            </h2>
                            <p className="sectionParagraph">
                                تسعى منصة وين أروح إلى أن تكون دليلاً شاملاً لكل
                                من يبحث عن أماكن وتجارب مميزة في الكويت.
                            </p>
                            <p className="sectionParagraph">
                                سواء كنت من سكان الكويت أو زائراً للبلد، تساعدك
                                المنصة على اكتشاف أفضل الأماكن والأنشطة التي
                                يمكن تجربتها.
                            </p>
                        </div>
                    </div>
                </section>

                {/* رؤيتنا */}
                <section className="ourVisionSection">
                    <div className="pageContainer">
                        <div className="contentWrapper">
                            <h2 className="sectionMainTitle">رؤيتنا</h2>
                            <p className="sectionParagraph">
                                نطمح أن تصبح منصة وين أروح المرجع الأول لاكتشاف
                                الأماكن والتجارب والأنشطة في الكويت.
                            </p>
                            <p className="sectionParagraph">
                                كما نعمل على تطوير المنصة باستمرار لتوفير تجربة
                                سهلة وممتعة تساعد المستخدمين على استكشاف الأماكن
                                بطريقة ذكية.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
            <div className="weenMainWrapper">
                {/* Footer */}
                <footer className="weenFooterZone">
                    <div className="weenMaxContainer weenFooterContainer">
                        <p>© 2026 Ween Aro7. جميع الحقوق محفوظة.</p>
                    </div>
                </footer>
            </div>
        </>
    );
};

export default AboutPage;
