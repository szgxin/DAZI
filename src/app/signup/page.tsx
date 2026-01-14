"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function SignupPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        firstName: "",
        age: "",
        sex: "",
        country: "",
        mbti: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate saving user profile
        const newUser = {
            id: "current-user",
            ...formData
        };

        // In a real app, this would be an API call. 
        // For prototype, we just store it in session/local storage or let it slide since we don't have a real backend.
        localStorage.setItem("dazi_user", JSON.stringify(newUser));

        setTimeout(() => {
            router.push("/");
        }, 1000);
    };

    return (
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem 1rem' }}>
            <div className="card glass animate-fade-in" style={{ width: '100%', maxWidth: '500px', padding: '2.5rem' }}>
                <h1 style={{ marginBottom: '0.5rem', fontSize: '2rem', fontWeight: 700, textAlign: 'center', background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    {t('signup.title')}
                </h1>
                <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#94a3b8' }}>
                    {t('signup.subtitle')}
                </p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                    {/* Account Info */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div style={{ gridColumn: '1 / -1' }}>
                            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.875rem', fontWeight: 500 }}>{t('signup.firstname')}</label>
                            <input
                                name="firstName"
                                type="text"
                                className="input"
                                value={formData.firstName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.875rem', fontWeight: 500 }}>{t('signup.email')}</label>
                            <input
                                name="email"
                                type="email"
                                className="input"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.875rem', fontWeight: 500 }}>{t('signup.password')}</label>
                            <input
                                name="password"
                                type="password"
                                className="input"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Demographics */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.875rem', fontWeight: 500 }}>{t('signup.age')}</label>
                            <input
                                name="age"
                                type="number"
                                className="input"
                                value={formData.age}
                                onChange={handleChange}
                                required
                                min="18"
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.875rem', fontWeight: 500 }}>{t('signup.sex')}</label>
                            <select
                                name="sex"
                                className="input"
                                value={formData.sex}
                                onChange={handleChange}
                                required
                            >
                                <option value="" disabled>{t('signup.sex_select')}</option>
                                <option value="Male">{t('signup.sex_male')}</option>
                                <option value="Female">{t('signup.sex_female')}</option>
                                <option value="Non-binary">{t('signup.sex_nonbinary')}</option>
                                <option value="Other">{t('signup.sex_other')}</option>
                                <option value="Prefer not to say">{t('signup.sex_prefer_not')}</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.875rem', fontWeight: 500 }}>{t('signup.country')}</label>
                        <input
                            name="country"
                            type="text"
                            className="input"
                            placeholder={t('signup.country_placeholder')}
                            value={formData.country}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* MBTI Section */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.875rem', fontWeight: 500 }}>
                            {t('signup.mbti_label')} <span style={{ color: 'var(--secondary)' }}>*</span>
                        </label>
                        <select
                            name="mbti"
                            className="input"
                            value={formData.mbti}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled>{t('signup.mbti_select')}</option>
                            <option value="INTJ">INTJ - Architect</option>
                            <option value="INTP">INTP - Logician</option>
                            <option value="ENTJ">ENTJ - Commander</option>
                            <option value="ENTP">ENTP - Debater</option>
                            <option value="INFJ">INFJ - Advocate</option>
                            <option value="INFP">INFP - Mediator</option>
                            <option value="ENFJ">ENFJ - Protagonist</option>
                            <option value="ENFP">ENFP - Campaigner</option>
                            <option value="ISTJ">ISTJ - Logistician</option>
                            <option value="ISFJ">ISFJ - Defender</option>
                            <option value="ESTJ">ESTJ - Executive</option>
                            <option value="ESFJ">ESFJ - Consul</option>
                            <option value="ISTP">ISTP - Virtuoso</option>
                            <option value="ISFP">ISFP - Adventurer</option>
                            <option value="ESTP">ESTP - Entrepreneur</option>
                            <option value="ESFP">ESFP - Entertainer</option>
                        </select>
                        <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', color: '#94a3b8' }}>
                            {t('signup.mbti_help')} <a href="https://www.16personalities.com/free-personality-test" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>{t('signup.mbti_link')}</a>.
                        </p>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }} disabled={loading}>
                        {loading ? t('signup.creating') : t('signup.button')}
                    </button>
                </form>

                <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem', color: '#64748b' }}>
                    {t('signup.has_account')} <Link href="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>{t('signup.login_link')}</Link>
                </p>
            </div>
        </div>
    );
}
