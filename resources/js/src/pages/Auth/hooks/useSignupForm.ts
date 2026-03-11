// hooks/useSignupForm.ts
import { useState, useCallback } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

interface SignupFormData {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
    language: "ar" | "en";
    city: string;
}

interface SignupErrors {
    [key: string]: string;
    general?: string;
}

export const useSignupForm = () => {
    const { signup } = useAuth();
    const navigate = useNavigate();

    // Form State
    const [formData, setFormData] = useState<SignupFormData>({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
        language: "ar" as const,
        city: "",
    });

    const [termsAccepted, setTermsAccepted] = useState(false);
    const [privacyAccepted, setPrivacyAccepted] = useState(false);
    const [errors, setErrors] = useState<SignupErrors>({});
    const [submitLoading, setSubmitLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // Input Handler
    const handleInputChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
            const { name, value } = e.target;
            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));

            // Clear error on input
            if (errors[name as keyof SignupErrors]) {
                setErrors((prev) => ({ ...prev, [name]: "" }));
            }
        },
        [errors],
    );

    // Client-side Validation
    const validateForm = useCallback((): boolean => {
        const newErrors: SignupErrors = {};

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

    // Submit Handler
    const handleSubmit = useCallback(
        async (e: React.FormEvent) => {
            e.preventDefault();

            if (!validateForm()) return;

            setSubmitLoading(true);

            try {
                await signup({
                    ...formData,
                    terms_accepted: termsAccepted,
                    privacy_accepted: privacyAccepted,
                });

                navigate("/", { replace: true });
            } catch (error: any) {
                // Handle server validation errors
                if (error.message?.includes("مسجل مسبقاً")) {
                    setErrors((prev) => ({
                        ...prev,
                        email: "هذا البريد مسجل مسبقاً. سجّل دخول.",
                    }));
                } else {
                    setErrors({
                        general: error.message || "حصل خطأ، حاول مرة ثانية.",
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
        ],
    );

    // Reset Form
    const resetForm = useCallback(() => {
        setFormData({
            name: "",
            email: "",
            password: "",
            password_confirmation: "",
            language: "ar",
            city: "",
        });
        setTermsAccepted(false);
        setPrivacyAccepted(false);
        setErrors({});
        setShowPassword(false);
    }, []);

    return {
        formData,
        termsAccepted,
        privacyAccepted,
        errors,
        submitLoading,
        showPassword,
        handleInputChange,
        handleSubmit,
        setTermsAccepted,
        setPrivacyAccepted,
        setShowPassword,
        resetForm,
        isFormValid:
            Object.keys(errors).length === 0 &&
            termsAccepted &&
            privacyAccepted,
    };
};
