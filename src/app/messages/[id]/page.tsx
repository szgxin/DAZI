"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function MessagePage() {
    const params = useParams();
    const router = useRouter();
    const { t } = useLanguage();
    const [messages, setMessages] = useState([
        { id: 1, sender: "them", text: "Hi there! I see you're going to Paris too!" }
    ]);
    const [newMessage, setNewMessage] = useState("");

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        setMessages([...messages, { id: Date.now(), sender: "me", text: newMessage }]);
        setNewMessage("");
        // Simulate reply
        setTimeout(() => {
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: "them", text: "That sounds great! Would you like to meet up?" }]);
        }, 1500);
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem', height: '100vh', display: 'flex', flexDirection: 'column' }}>
            <header style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <button onClick={() => router.back()} className="btn" style={{ padding: '0.5rem', background: 'transparent', fontSize: '1.5rem' }}>
                    ←
                </button>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{t('message.title')}</h1>
            </header>

            <div className="card glass" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            style={{
                                alignSelf: msg.sender === 'me' ? 'flex-end' : 'flex-start',
                                maxWidth: '70%',
                                background: msg.sender === 'me' ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                                padding: '0.75rem 1rem',
                                borderRadius: '1rem',
                                borderBottomRightRadius: msg.sender === 'me' ? '0' : '1rem',
                                borderBottomLeftRadius: msg.sender === 'them' ? '0' : '1rem',
                            }}
                        >
                            {msg.text}
                        </div>
                    ))}
                </div>

                <form onSubmit={handleSend} style={{ padding: '1rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.5rem' }}>
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder={t('message.placeholder')}
                        className="input"
                        style={{ borderRadius: '2rem' }}
                    />
                    <button type="submit" className="btn btn-primary" style={{ borderRadius: '50%', width: '48px', height: '48px', padding: 0 }}>
                        ➤
                    </button>
                </form>
            </div>
        </div>
    );
}
