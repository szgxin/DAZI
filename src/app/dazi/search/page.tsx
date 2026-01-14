"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

// Mock Data Types
type Trip = {
    id: string;
    user: string;
    destination: string;
    date: string;
    duration: string;
    hotel: string;
    daziType: string;
};

// Seed Data
const MOCK_TRIPS: Trip[] = [
    { id: "1", user: "Alice", destination: "Paris, France", date: "2023-11-15", duration: "5", hotel: "Le Meurice", daziType: "Foodie" },
    { id: "2", user: "Bob", destination: "Tokyo, Japan", date: "2023-12-01", duration: "7", hotel: "Park Hyatt", daziType: "Photography" },
    { id: "3", user: "Charlie", destination: "New York, USA", date: "2023-11-20", duration: "3", hotel: "The Plaza", daziType: "Nightlife" },
];

// Helper to translate Dazi types
const getTranslatedDaziType = (type: string, t: any) => {
    const map: Record<string, string> = {
        "Adventure": "trip.type_adventure",
        "Relaxation": "trip.type_relaxation",
        "Foodie": "trip.type_foodie",
        "Photography": "trip.type_photography",
        "Nightlife": "trip.type_nightlife"
    };

    const key = map[type];
    return key ? t(key) : type;
};

export default function SearchDaziPage() {
    const [trips, setTrips] = useState<Trip[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const router = useRouter();
    const { t } = useLanguage();

    useEffect(() => {
        // Load local storage trips and merge with mock
        const localTrips = JSON.parse(localStorage.getItem("dazi_trips") || "[]");
        setTrips([...MOCK_TRIPS, ...localTrips]);
    }, []);

    const filteredTrips = trips.filter(trip =>
        trip.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.daziType.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container" style={{ padding: '4rem 1rem', minHeight: '100vh' }}>
            <header style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>{t('search.title')}</h1>
                <div style={{ position: 'relative' }}>
                    <input
                        type="text"
                        placeholder={t('search.placeholder')}
                        className="input"
                        style={{ paddingLeft: '3rem' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1.25rem' }}>🔍</span>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {filteredTrips.map((trip) => (
                    <div key={trip.id} className="card glass animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: 600, fontSize: '1.125rem', color: 'var(--primary)' }}>{trip.user}</span>
                            <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                                {getTranslatedDaziType(trip.daziType, t)}
                            </span>
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{trip.destination}</h3>
                        <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>📅 {trip.date} • {trip.duration} {t('search.days')}</p>
                        {trip.hotel && <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>🏨 {trip.hotel}</p>}

                        <div style={{ marginTop: '1.5rem' }}>
                            <Link href={`/messages/${trip.id}`} className="btn btn-primary" style={{ width: '100%' }}>
                                {t('search.connect')}
                            </Link>
                        </div>
                    </div>
                ))}
                {filteredTrips.length === 0 && (
                    <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#94a3b8' }}>{t('search.no_results')}</p>
                )}
            </div>
        </div>
    );
}
