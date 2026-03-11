import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./src/contexts/AuthContext";
import HomePage from "./src/pages/HomePage";
import SignupPage from "./src/pages/Auth/SignupPage";
import { Routes, Route, Navigate } from "react-router-dom";
import AboutPlatformSection from "./src/pages/components/AboutPlatformSection";
import "./assets/scss/Main.scss";
import AboutPage from "./src/pages/AboutPage";
// ✅ دالة لاستدعاء App من أي مكان
export function renderApp(containerId: string = "root") {
    const container = document.getElementById(containerId) as HTMLElement;

    // ✅ استخدم continue بدل return في ES module
    if (!container) {
        console.error(`Container ${containerId} not found!`);
        return null; // داخل function ok
    }

    const root = createRoot(container);

    root.render(
        <React.StrictMode>
            <AuthProvider>
                <BrowserRouter>
                    <div className="app-wrapper">
                        <div className="home-container">
                            <Routes>
                                <Route
                                    path="/"
                                    element={<Navigate to="/kw" replace />}
                                />
                                <Route path="/kw" element={<HomePage />} />
                                <Route
                                    path="/signup"
                                    element={<SignupPage />}
                                />

                                <Route path="/about" element={<AboutPage />} />
                                <Route path="/login" element={<SignupPage />} />
                                <Route
                                    path="*"
                                    element={<Navigate to="/kw" replace />}
                                />
                            </Routes>
                        </div>
                    </div>
                </BrowserRouter>
            </AuthProvider>
        </React.StrictMode>,
    );
}

// ✅ شغّل على #root تلقائياً
const initApp = () => {
    renderApp();
};

// ✅ للاستخدام الخارجي
(window as any).renderWeenApp = renderApp;

// ✅ شغّل لما الـ DOM يتحمل
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}
