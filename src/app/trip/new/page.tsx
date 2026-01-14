"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function RegisterTripPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        destination: "",
        date: "",
        duration: "",
        hotel: "",
        daziType: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate saving to DB (Local Storage for demo)
        const newTrip = {
            id: Date.now().toString(),
            user: "Current User",
            ...formData
        };

        const existingTrips = JSON.parse(localStorage.getItem("dazi_trips") || "[]");
        localStorage.setItem("dazi_trips", JSON.stringify([...existingTrips, newTrip]));

        setTimeout(() => {
            // successful save
            router.push("/dazi/search"); // Redirect to search to see results
        }, 1000);
    };

    return (
        <div className="container" style={{ padding: '4rem 1rem', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
            <div className="card glass animate-fade-in" style={{ width: '100%', maxWidth: '600px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem', textAlign: 'center' }}>{t('trip.title')}</h1>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>{t('trip.destination')}</label>
                        <input
                            name="destination"
                            type="text"
                            placeholder={t('trip.destination_placeholder')}
                            className="input"
                            value={formData.destination}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>{t('trip.start_date')}</label>
                            <input
                                name="date"
                                type="date"
                                className="input"
                                value={formData.date}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>{t('trip.duration')}</label>
                            <input
                                name="duration"
                                type="number"
                                placeholder={t('trip.duration_placeholder')}
                                className="input"
                                value={formData.duration}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>{t('trip.hotel')}</label>
                        <input
                            name="hotel"
                            type="text"
                            placeholder={t('trip.hotel_placeholder')}
                            className="input"
                            value={formData.hotel}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>{t('trip.dazi_type')}</label>
                        <select
                            name="daziType"
                            className="input"
                            value={formData.daziType}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled>{t('trip.dazi_type_select')}</option>
                            <option value="Adventure">{t('trip.type_adventure')}</option>
                            <option value="Relaxation">{t('trip.type_relaxation')}</option>
                            <option value="Foodie">{t('trip.type_foodie')}</option>
                            <option value="Photography">{t('trip.type_photography')}</option>
                            <option value="Nightlife">{t('trip.type_nightlife')}</option>
                        </select>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }} disabled={loading}>
                        {loading ? t('trip.registering') : t('trip.button')}
                    </button>
                </form>
            </div>
        </div>
    );
}
