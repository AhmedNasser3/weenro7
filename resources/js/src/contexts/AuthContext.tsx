// contexts/AuthContext.tsx - **المُصحح النهائي 100% مع إصلاح الـ 500 Error**
import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
} from "react";

interface User {
    id: number;
    name: string;
    email: string;
    language: "ar" | "en";
    city?: string;
}

interface Consent {
    has_full_consent: boolean;
    cookies_analytics: boolean;
    cookies_marketing: boolean;
}

interface ApiError {
    message: string;
    response?: {
        status: number;
        data: any;
        errors: Record<string, string[]>;
    };
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    sessionId: string | null;
    consent: Consent | null;
    loading: boolean;
    signup: (data: any) => Promise<void>;
    login: (data: any) => Promise<void>;
    logout: () => void;
    getConsentStatus: () => Promise<void>;
    saveCookiePreferences: (
        analytics: boolean,
        marketing: boolean,
    ) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
    children,
}) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [sessionId, setSessionId] = useState<string | null>(null);
    const [consent, setConsent] = useState<Consent | null>(null);
    const [loading, setLoading] = useState(true);

    // ✅ API helper مع full error details + logging
    const apiRequest = async (
        url: string,
        options: RequestInit = {},
    ): Promise<any> => {
        const token = localStorage.getItem("token");
        const csrfToken = document
            .querySelector('meta[name="csrf-token"]')
            ?.getAttribute("content");

        console.log(
            `🌐 API Request: ${url}`,
            options.body ? "Payload sent" : "No payload",
        );

        const config: RequestInit = {
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                "X-CSRF-TOKEN": csrfToken || "",
                "X-Requested-With": "XMLHttpRequest",
                ...(token && { Authorization: `Bearer ${token}` }),
            },
            credentials: "include",
            ...options,
        };

        const response = await fetch(`http://127.0.0.1:8000${url}`, config);

        // ✅ Log الـ response status
        console.log(`📡 Response status: ${response.status}`);

        if (!response.ok) {
            let errorData = {};
            try {
                errorData = await response.json();
            } catch {
                // Non-JSON error
            }

            console.error(`❌ API Error ${response.status}:`, errorData);

            const error: ApiError = {
                message: errorData.message || `HTTP ${response.status}`,
                response: {
                    status: response.status,
                    data: errorData,
                    errors: errorData.errors || {},
                },
            };

            throw error;
        }

        const data = await response.json();
        console.log(`✅ API Success:`, data);
        return data;
    };

    const getConsentStatus = async () => {
        try {
            const sessionIdLocal = sessionStorage.getItem("session_id");
            if (sessionIdLocal) {
                const response = await apiRequest(
                    `/api/consent/status?session_id=${sessionIdLocal}`,
                );
                setConsent(response.data);
                setSessionId(sessionIdLocal);
            }
        } catch (error) {
            console.log("No consent record found");
        }
    };

    const signup = async (data: any) => {
        console.log("🚀 Starting signup with data:", data);

        // ✅ تأكد من وجود password_confirmation
        if (!data.password_confirmation) {
            throw new Error("تأكيد كلمة المرور مفقود");
        }

        try {
            const response = await apiRequest("/auth/signup", {
                method: "POST",
                body: JSON.stringify(data),
            });

            console.log("📦 Raw signup response:", response);

            // ✅ تحقق من success flag من Backend
            if (!response.success) {
                throw {
                    message: response.message || "فشل في إنشاء الحساب",
                    response: { data: response },
                };
            }

            // ✅ تحقق من وجود data
            if (!response.data) {
                throw {
                    message: "Invalid response structure - no data",
                    response: { data: response },
                };
            }

            const { user, token, session_id, consent } = response.data;

            if (!user || !token || !session_id) {
                throw {
                    message:
                        "Missing required fields: user, token, or session_id",
                    response: { data: { user, token, session_id } },
                };
            }

            // ✅ حفظ البيانات في state
            setUser(user);
            setToken(token);
            setSessionId(session_id);
            setConsent(consent);

            // ✅ حفظ في localStorage/sessionStorage
            localStorage.setItem("token", token);
            sessionStorage.setItem("session_id", session_id);

            console.log("✅ Signup SUCCESS - State updated");

            if (consent?.cookies_analytics) {
                window.gtag?.("event", "signup_success");
            }
        } catch (error: any) {
            console.error("💥 SIGNUP FAILED:", error);
            throw error; // Re-throw مع full details
        }
    };

    const login = async (data: any) => {
        const response = await apiRequest("/auth/login", {
            method: "POST",
            body: JSON.stringify(data),
        });

        const { user, token, session_id } = response.data;
        setUser(user);
        setToken(token);
        setSessionId(session_id);

        localStorage.setItem("token", token);
        sessionStorage.setItem("session_id", session_id);
    };

    const logout = async () => {
        try {
            if (token) {
                await apiRequest("/auth/logout", { method: "POST" });
            }
        } catch (error) {
            console.log("Logout error:", error);
        }

        setUser(null);
        setToken(null);
        setSessionId(null);
        setConsent(null);
        localStorage.removeItem("token");
        sessionStorage.removeItem("session_id");
    };

    const saveCookiePreferences = async (
        analytics: boolean,
        marketing: boolean,
    ) => {
        const sessionIdLocal = sessionStorage.getItem("session_id");
        if (!sessionIdLocal) return;

        const response = await apiRequest("/api/consent/cookies", {
            method: "POST",
            body: JSON.stringify({
                session_id: sessionIdLocal,
                cookies_analytics: analytics,
                cookies_marketing: marketing,
            }),
        });

        setConsent(response.data);
    };

    useEffect(() => {
        const token = localStorage.getItem("token");
        const sessionIdLocal = sessionStorage.getItem("session_id");

        if (token) {
            setToken(token);
        }

        if (sessionIdLocal) {
            setSessionId(sessionIdLocal);
        }

        getConsentStatus();
        setLoading(false);
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                sessionId,
                consent,
                loading,
                signup,
                login,
                logout,
                getConsentStatus,
                saveCookiePreferences,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
