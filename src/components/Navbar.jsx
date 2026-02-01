import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Features', path: '/#features' },
        { name: 'About', path: '/about' },
        { name: 'Blog', path: '/blog' },
        { name: 'Developers', path: '/#devs' },
    ];

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            zIndex: 1000,
            padding: '20px 0',
            transition: 'all 0.3s ease',
            backgroundColor: scrolled || mobileMenuOpen ? 'rgba(10, 10, 10, 0.95)' : 'transparent',
            backdropFilter: scrolled ? 'blur(10px)' : 'none',
            borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.05)' : 'none'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: '#fff' }}>Annexa</span><span className="text-gradient">Pay</span>
                </Link>

                {/* Desktop Menu */}
                <ul style={{ display: 'flex', gap: '40px', alignItems: 'center' }} className="desktop-menu">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            {link.path.startsWith('/#') ? (
                                <a href={link.path.substring(1)} style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', fontWeight: '500', transition: 'color 0.3s' }}
                                    onMouseOver={(e) => e.target.style.color = '#fff'}
                                    onMouseOut={(e) => e.target.style.color = 'var(--color-text-muted)'}>
                                    {link.name}
                                </a>
                            ) : (
                                <Link to={link.path} style={{ color: location.pathname === link.path ? '#fff' : 'var(--color-text-muted)', fontSize: '0.95rem', fontWeight: '500', transition: 'color 0.3s' }}
                                    onMouseOver={(e) => e.target.style.color = '#fff'}
                                    onMouseOut={(e) => {
                                        if (location.pathname !== link.path) e.target.style.color = 'var(--color-text-muted)';
                                    }}>
                                    {link.name}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>

                <div className="desktop-menu">
                    <button className="btn-primary">Get Started</button>
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ color: '#fff', fontSize: '1.5rem', background: 'none' }}>
                    {mobileMenuOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div style={{
                    position: 'fixed',
                    top: '80px',
                    left: 0,
                    width: '100%',
                    height: 'calc(100vh - 80px)',
                    backgroundColor: '#0a0a0a',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px'
                }}>
                    {navLinks.map((link) => (
                        link.path.startsWith('/#') ? (
                            <a key={link.name} href={link.path.substring(1)} onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.2rem', color: '#fff' }}>
                                {link.name}
                            </a>
                        ) : (
                            <Link key={link.name} to={link.path} onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.2rem', color: '#fff' }}>
                                {link.name}
                            </Link>
                        )
                    ))}
                    <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 'auto' }}>Get Started</button>
                </div>
            )}

            <style>{`
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
        }
        @media (min-width: 769px) {
          .mobile-toggle { display: none !important; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
