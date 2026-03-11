// pages/SignupPage.tsx - **النسخة المُصححة 100% مع debugging كامل**
import React, { useState, useCallback } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../../layouts/navbar";

const SignupPage: React.FC = () => {
    const { signup, loading: authLoading } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
        language: "ar",
        city: "",
    });
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [privacyAccepted, setPrivacyAccepted] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [submitLoading, setSubmitLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // ✅ Optimized input handler مع useCallback + logging
    const handleInputChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
            const { name, value } = e.target;
            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));

            // مسح الخطأ عند الكتابة
            if (errors[name as keyof typeof errors]) {
                setErrors((prev) => ({ ...prev, [name]: "" }));
            }
        },
        [errors],
    );

    // ✅ Client-side validation محسن
    const validateForm = useCallback((): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) newErrors.name = "الاسم مطلوب";
        if (!formData.email.trim()) newErrors.email = "البريد الإلكتروني مطلوب";
        else if (!/\S+@\S+\.\S+/.test(formData.email))
            newErrors.email = "البريد الإلكتروني غير صحيح";

        if (formData.password.length < 8)
            newErrors.password = "كلمة المرور لازم تكون 8 أحرف على الأقل";
        else if (!/\d/.test(formData.password))
            newErrors.password = "كلمة المرور لازم تحتوي رقم واحد على الأقل";

        if (formData.password !== formData.password_confirmation)
            newErrors.password_confirmation = "تأكيد كلمة المرور غير متطابق";

        if (!termsAccepted) newErrors.terms = "لازم توافق على الشروط والأحكام";
        if (!privacyAccepted)
            newErrors.privacy = "لازم توافق على سياسة الخصوصية";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }, [formData, termsAccepted, privacyAccepted]);

    // ✅ Error handling محسن + logging كامل
    const handleSubmit = useCallback(
        async (e: React.FormEvent) => {
            e.preventDefault();

            if (!validateForm()) return;

            // ✅ LOG البيانات قبل الإرسال 👈 مهم جداً
            const submitData = {
                ...formData,
                terms_accepted: termsAccepted,
                privacy_accepted: privacyAccepted,
            };
            console.log("📤 SUBMIT DATA TO BACKEND:", submitData);

            setSubmitLoading(true);
            setErrors({}); // Clear previous errors

            try {
                await signup(submitData);
                console.log("✅ SIGNUP SUCCESS - Navigating to home");
                navigate("/", { replace: true });
            } catch (error: any) {
                console.error("💥 SIGNUP ERROR:", error);

                // ✅ Error handling محسن للـ new AuthContext structure
                const backendMessage =
                    error.response?.data?.message || error.message;
                const backendErrors = error.response?.data?.errors || {};

                console.log("🔍 Backend message:", backendMessage);
                console.log("🔍 Backend errors:", backendErrors);

                // Check for duplicate email specifically
                if (
                    backendMessage?.includes("مسجل مسبقاً") ||
                    backendErrors.email?.[0]?.includes("مسجل مسبقاً")
                ) {
                    setErrors({
                        email: "هذا البريد مسجل مسبقاً. سجّل دخول.",
                    });
                } else if (
                    backendErrors.password ||
                    backendErrors.password_confirmation
                ) {
                    setErrors({
                        ...backendErrors,
                        password:
                            backendErrors.password?.[0] || errors.password,
                    });
                } else {
                    setErrors({
                        general: backendMessage || "حصل خطأ، حاول مرة ثانية.",
                    });
                }
            } finally {
                setSubmitLoading(false);
            }
        },
        [
            formData,
            termsAccepted,
            privacyAccepted,
            signup,
            navigate,
            validateForm,
            errors,
        ],
    );

    // ✅ Check if form is valid for button state
    const isFormValid =
        Object.keys(errors).length === 0 &&
        termsAccepted &&
        privacyAccepted &&
        formData.name.trim() &&
        formData.email.trim() &&
        formData.password.length >= 8 &&
        formData.password_confirmation.length >= 8 &&
        formData.password === formData.password_confirmation;

    return (
        <>
            <Navbar />
            <div
                className="signup-page"
                style={{ display: "flex", justifyContent: "center" }}
            >
                <div
                    className="container"
                    style={{
                        marginTop: "64px",
                    }}
                >
                    <div className="signup-card">
                        {/* Header */}
                        <div className="signup-header">
                            <h1 className="signup-title">
                                أهلاً بك في وين أروح؟
                            </h1>
                            <p className="signup-subtitle">
                                أنشئ حسابك عشان نقدر نخصص لك التجربة ونساعدك
                                تختار أفضل الأماكن والرحلات في الكويت
                            </p>
                        </div>

                        {/* Form */}
                        <form
                            onSubmit={handleSubmit}
                            className="signup-form"
                            noValidate
                        >
                            {errors.general && (
                                <div
                                    className="error-message global"
                                    role="alert"
                                >
                                    {errors.general}
                                </div>
                            )}

                            {/* Name Field */}
                            <div className="form-group">
                                <label htmlFor="name">الاسم الكامل</label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className={`form-input ${errors.name ? "error" : ""}`}
                                    placeholder="أدخل اسمك الكامل"
                                    required
                                    aria-describedby={
                                        errors.name ? "name-error" : undefined
                                    }
                                />
                                {errors.name && (
                                    <span
                                        id="name-error"
                                        className="error-text"
                                        role="alert"
                                    >
                                        {errors.name}
                                    </span>
                                )}
                            </div>

                            {/* Email Field */}
                            <div className="form-group">
                                <label htmlFor="email">البريد الإلكتروني</label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className={`form-input ${errors.email ? "error" : ""}`}
                                    placeholder="example@email.com"
                                    required
                                    aria-describedby={
                                        errors.email ? "email-error" : undefined
                                    }
                                />
                                {errors.email && (
                                    <span
                                        id="email-error"
                                        className="error-text"
                                        role="alert"
                                    >
                                        {errors.email}
                                    </span>
                                )}
                            </div>

                            {/* Password Field */}
                            <div className="form-group">
                                <label htmlFor="password">كلمة المرور</label>
                                <div className="password-wrapper">
                                    <input
                                        id="password"
                                        name="password"
                                        type={
                                            showPassword ? "text" : "password"
                                        }
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        className={`form-input ${errors.password ? "error" : ""}`}
                                        placeholder="كلمة مرور قوية (8 أحرف + رقم)"
                                        required
                                        minLength={8}
                                        aria-describedby={
                                            errors.password
                                                ? "password-error"
                                                : undefined
                                        }
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        aria-label={
                                            showPassword
                                                ? "إخفاء كلمة المرور"
                                                : "إظهار كلمة المرور"
                                        }
                                    >
                                        {showPassword ? "🙈" : "👁️"}
                                    </button>
                                </div>
                                {errors.password && (
                                    <span
                                        id="password-error"
                                        className="error-text"
                                        role="alert"
                                    >
                                        {errors.password}
                                    </span>
                                )}
                            </div>

                            {/* Confirm Password Field */}
                            <div className="form-group">
                                <label htmlFor="password_confirmation">
                                    تأكيد كلمة المرور
                                </label>
                                <input
                                    id="password_confirmation"
                                    name="password_confirmation"
                                    type={showPassword ? "text" : "password"}
                                    value={formData.password_confirmation}
                                    onChange={handleInputChange}
                                    className={`form-input ${errors.password_confirmation ? "error" : ""}`}
                                    placeholder="أعد كلمة المرور"
                                    required
                                />
                                {errors.password_confirmation && (
                                    <span className="error-text" role="alert">
                                        {errors.password_confirmation}
                                    </span>
                                )}
                            </div>

                            {/* Language Field */}
                            <div className="form-group">
                                <label htmlFor="language">اللغة المفضلة</label>
                                <select
                                    id="language"
                                    name="language"
                                    value={formData.language}
                                    onChange={handleInputChange}
                                    className="form-select"
                                >
                                    <option value="ar">العربية</option>
                                    <option value="en">English</option>
                                </select>
                            </div>

                            {/* City Field (Optional) */}
                            <div className="form-group">
                                <label htmlFor="city">المدينة (اختياري)</label>
                                <input
                                    id="city"
                                    name="city"
                                    type="text"
                                    value={formData.city}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    placeholder="الكويت سيتي، السالمية..."
                                    maxLength={100}
                                />
                            </div>

                            {/* Terms & Privacy Checkboxes */}
                            <div className="consent-section">
                                <div className="checkbox-group">
                                    <label className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={termsAccepted}
                                            onChange={(e) =>
                                                setTermsAccepted(
                                                    e.target.checked,
                                                )
                                            }
                                            required
                                            aria-describedby={
                                                errors.terms
                                                    ? "terms-error"
                                                    : undefined
                                            }
                                        />
                                        <span className="checkmark"></span>
                                        أوافق على{" "}
                                        <a
                                            href="/terms"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            الشروط والأحكام
                                        </a>
                                        {errors.terms && (
                                            <span
                                                id="terms-error"
                                                className="error-inline"
                                                role="alert"
                                            >
                                                * مطلوب
                                            </span>
                                        )}
                                    </label>
                                </div>

                                <div className="checkbox-group">
                                    <label className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={privacyAccepted}
                                            onChange={(e) =>
                                                setPrivacyAccepted(
                                                    e.target.checked,
                                                )
                                            }
                                            required
                                            aria-describedby={
                                                errors.privacy
                                                    ? "privacy-error"
                                                    : undefined
                                            }
                                        />
                                        <span className="checkmark"></span>
                                        أوافق على{" "}
                                        <a
                                            href="/privacy"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            سياسة الخصوصية
                                        </a>
                                        {errors.privacy && (
                                            <span
                                                id="privacy-error"
                                                className="error-inline"
                                                role="alert"
                                            >
                                                * مطلوب
                                            </span>
                                        )}
                                    </label>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={
                                    !isFormValid || submitLoading || authLoading
                                }
                                className={`submit-btn ${!isFormValid || submitLoading || authLoading ? "disabled" : ""}`}
                                aria-busy={submitLoading}
                            >
                                {submitLoading
                                    ? "⏳ جاري الإنشاء..."
                                    : "إنشاء حساب"}
                            </button>

                            {/* Login Link */}
                            <div className="login-link">
                                عندك حساب؟{" "}
                                <a
                                    href="/login"
                                    aria-label="انتقل لصفحة تسجيل الدخول"
                                >
                                    سجّل دخول
                                </a>
                            </div>
                        </form>
                    </div>
                </div>
            </div>{" "}
        </>
    );
};

export default SignupPage;
