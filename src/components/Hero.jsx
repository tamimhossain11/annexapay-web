import React from 'react';
import { FaArrowRight, FaShieldAlt } from 'react-icons/fa';

const Hero = () => {
    return (
        <header style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            paddingTop: '80px',
            overflow: 'hidden'
        }}>
            {/* Background Elements */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                right: '-10%',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(0, 237, 164, 0.15) 0%, rgba(0, 0, 0, 0) 70%)',
                filter: 'blur(80px)',
                zIndex: -1
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-10%',
                left: '-10%',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(0, 237, 164, 0.05) 0%, rgba(0, 0, 0, 0) 70%)',
                filter: 'blur(80px)',
                zIndex: -1
            }} />

            <div className="container">
                <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>

                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 16px',
                        background: 'rgba(0, 237, 164, 0.1)',
                        borderRadius: '50px',
                        marginBottom: '24px',
                        border: '1px solid rgba(0, 237, 164, 0.2)'
                    }}>
                        <FaShieldAlt style={{ color: 'var(--color-primary)' }} />
                        <span style={{ color: 'var(--color-primary)', fontSize: '0.9rem', fontWeight: '500' }}>Trusted by 500+ Businesses in Bangladesh</span>
                    </div>

                    <h1 style={{
                        fontSize: 'clamp(3rem, 5vw, 4.5rem)',
                        fontWeight: '800',
                        lineHeight: '1.1',
                        marginBottom: '24px',
                        letterSpacing: '-1px'
                    }}>
                        The Next Gen <br />
                        <span className="text-gradient">Payment Gateway</span>
                    </h1>

                    <p style={{
                        fontSize: '1.2rem',
                        color: 'var(--color-text-muted)',
                        marginBottom: '40px',
                        maxWidth: '600px',
                        marginLeft: 'auto',
                        marginRight: 'auto'
                    }}>
                        Seamlessly integrate AI-powered payments. Detect fraud in real-time.
                        Experience the fastest settlement rates in Bangladesh.
                    </p>

                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
                            Start Integration <FaArrowRight />
                        </button>
                        <button style={{
                            padding: '16px 32px',
                            fontSize: '1.1rem',
                            background: 'transparent',
                            border: '1px solid #333',
                            color: '#fff',
                            borderRadius: '8px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }}
                            onMouseOver={(e) => { e.target.style.borderColor = 'var(--color-primary)'; e.target.style.color = 'var(--color-primary)'; }}
                            onMouseOut={(e) => { e.target.style.borderColor = '#333'; e.target.style.color = '#fff'; }}
                        >
                            Contact Sales
                        </button>
                    </div>

                </div>
            </div>
        </header>
    );
};

export default Hero;
