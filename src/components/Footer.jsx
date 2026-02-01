import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#050505', paddingTop: '80px', paddingBottom: '40px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '40px',
                    marginBottom: '60px'
                }}>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: '#fff' }}>Annexa</span><span className="text-gradient">Pay</span>
                        </h3>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '20px', maxWidth: '300px' }}>
                            Empowering Bangladesh with the most advanced, secure, and fast payment gateway infrastructure.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ color: '#fff', fontWeight: '600', marginBottom: '20px' }}>Product</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)' }}>Features</a></li>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)' }}>Pricing</a></li>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)' }}>API</a></li>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)' }}>Showcase</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ color: '#fff', fontWeight: '600', marginBottom: '20px' }}>Company</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)' }}>About Us</a></li>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)' }}>Careers</a></li>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)' }}>Contact</a></li>
                            <li><a href="#" style={{ color: 'var(--color-text-muted)' }}>Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ color: '#fff', fontWeight: '600', marginBottom: '20px' }}>Stay Connected</h4>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '16px' }}>Join our newsletter for updates.</p>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <input type="email" placeholder="Enter email" style={{
                                background: '#1a1a1a',
                                border: '1px solid #333',
                                padding: '10px',
                                borderRadius: '6px',
                                color: '#fff',
                                width: '100%'
                            }} />
                            <button style={{
                                background: 'var(--color-primary)',
                                color: '#000',
                                padding: '10px 20px',
                                borderRadius: '6px',
                                fontWeight: '600'
                            }}>Go</button>
                        </div>
                    </div>
                </div>

                <div style={{ textAlign: 'center', paddingTop: '40px', borderTop: '1px solid rgba(255,255,255,0.05)', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} AnnexaPay. All rights reserved. Made in Bangladesh.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
