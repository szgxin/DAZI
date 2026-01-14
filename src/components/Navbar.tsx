"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { t } = useLanguage();

    // Don't show navbar on login or signup pages
    if (pathname === "/login" || pathname === "/signup") {
        return null; // Note: We might want the switcher accessible? 
        // User request "switch to difference language version... Now please provide english and chinese version"
        // Usually good to have on login page too.
        // Let's keep it null here as requested by original design, but I'll add switcher to Login Page separately.
    }

    const handleLogout = () => {
        // Clear user session
        localStorage.removeItem("dazi_user");
        // Redirect to login
        router.push("/login");
    };

    return (
        <nav className="glass" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            padding: '1rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid var(--glass-border)'
        }}>
            <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 700, background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {t('app.name')}
            </Link>

            <div style={{ display: 'flex', alignItems: 'center' }}>
                <button
                    onClick={handleLogout}
                    className="btn"
                    style={{
                        fontSize: '0.875rem',
                        padding: '0.5rem 1rem',
                        background: 'rgba(255, 255, 255, 0.05)',
                        color: '#cbd5e1',
                        border: '1px solid rgba(255, 255, 255, 0.1)'
                    }}
                >
                    {t('nav.logout')}
                </button>
                <LanguageSwitcher />
            </div>
        </nav>
    );
}
