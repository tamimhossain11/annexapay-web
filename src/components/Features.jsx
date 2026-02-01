import React from 'react';
import { FaBrain, FaBolt, FaLock, FaPercentage } from 'react-icons/fa';

const features = [
    {
        icon: <FaBrain />,
        title: 'AI-Powered Insights',
        desc: 'Smart routing and analytics to optimize your revenue streams instantly.'
    },
    {
        icon: <FaLock />,
        title: 'Fraud Detection',
        desc: 'ML algorithms detect and block suspicious transactions in real-time.'
    },
    {
        icon: <FaBolt />,
        title: 'Instant Settlements',
        desc: 'Get your funds accessible immediately with our lightning-fast processing.'
    },
    {
        icon: <FaPercentage />,
        title: 'Better Rates',
        desc: 'Competitive transaction fees tailored for businesses of all sizes.'
    }
];

const Features = () => {
    return (
        <section id="features" className="section-padding" style={{ backgroundColor: 'var(--color-bg-light)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '16px' }}>Why <span className="text-gradient">AnnexaPay?</span></h2>
                    <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                        We're not just a gateway; we're your growth partner. Built for scale, security, and speed.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '30px'
                }}>
                    {features.map((feature, index) => (
                        <div key={index} style={{
                            background: 'var(--color-bg-card)',
                            padding: '30px',
                            borderRadius: '16px',
                            border: '1px solid rgba(255,255,255,0.05)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                        }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.transform = 'translateY(-10px)';
                                e.currentTarget.style.boxShadow = 'var(--shadow-glow)';
                                e.currentTarget.style.borderColor = 'var(--color-primary)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                            }}
                        >
                            <div style={{
                                fontSize: '2rem',
                                color: 'var(--color-primary)',
                                marginBottom: '20px',
                                background: 'rgba(0, 237, 164, 0.1)',
                                width: '60px',
                                height: '60px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '12px'
                            }}>
                                {feature.icon}
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px' }}>{feature.title}</h3>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
