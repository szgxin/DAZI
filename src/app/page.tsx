"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const router = useRouter();
  const { t } = useLanguage();
  const [userName, setUserName] = useState("Traveler");

  useEffect(() => {
    const storedUser = localStorage.getItem("dazi_user");
    if (!storedUser) {
      router.push("/login"); // Auth Guard
    } else {
      const user = JSON.parse(storedUser);
      // If user came from signup, they have firstName. 
      // If mock login, we might not have it, so fallback or extract 
      if (user.firstName) {
        setUserName(user.firstName);
      } else if (user.email) {
        // Extract name from email if no first name (e.g. for simple login)
        setUserName(user.email.split('@')[0]);
      }
    }
  }, [router]);

  return (
    <main className="container animate-fade-in" style={{ padding: '4rem 1rem', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

      <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          {t('dashboard.welcome', { name: userName })}
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#94a3b8' }}>
          {t('dashboard.subtitle')}
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', width: '100%', maxWidth: '800px' }}>

        {/* Register Trip Card */}
        <Link href="/trip/new" className="card glass" style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '3rem',
          textAlign: 'center',
          transition: 'transform 0.2s',
          cursor: 'pointer',
          textDecoration: 'none'
        }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', fontSize: '2rem' }}>
            ✈️
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--foreground)' }}>{t('dashboard.register_trip')}</h2>
          <p style={{ color: '#94a3b8' }}>{t('dashboard.register_trip_desc')}</p>
        </Link>

        {/* Look for Dazi Card */}
        <Link href="/dazi/search" className="card glass" style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '3rem',
          textAlign: 'center',
          transition: 'transform 0.2s',
          cursor: 'pointer',
          textDecoration: 'none'
        }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', fontSize: '2rem' }}>
            🔍
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--foreground)' }}>{t('dashboard.look_for_dazi')}</h2>
          <p style={{ color: '#94a3b8' }}>{t('dashboard.look_for_dazi_desc')}</p>
        </Link>

      </div>
    </main>
  );
}
