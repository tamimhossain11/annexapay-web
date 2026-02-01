import React from 'react';
import { FaCheckCircle, FaRocket, FaUsers } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => {
    return (
        <div className="app">
            <Navbar />
            <div style={{ paddingTop: '80px', paddingBottom: '80px' }}>

                {/* Header */}
                <div className="container" style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '20px' }}>
                        Revolutionizing Payments in <span className="text-gradient">Bangladesh</span>
                    </h1>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
                        AnnexaPay is not just a gateway; it's the financial backbone for the next generation of digital businesses.
                    </p>
                </div>

                {/* Mission Section */}
                <section className="container" style={{ marginBottom: '100px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '50px', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '20px' }}>Our Mission</h2>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', marginBottom: '20px', lineHeight: '1.8' }}>
                            We are on a mission to democratize access to advanced financial tools. By integrating <strong>Artificial Intelligence</strong> and <strong>Machine Learning</strong> into the core of our payment infrastructure, we provide businesses with security and insights previously reserved for global giants.
                        </p>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.1rem' }}>
                                <FaRocket style={{ color: 'var(--color-primary)' }} /> Fastest Settlement Times
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.1rem' }}>
                                <FaUsers style={{ color: 'var(--color-primary)' }} /> Customer-First Support
                            </li>
                        </ul>
                    </div>
                    <div style={{
                        background: 'radial-gradient(circle, rgba(0,237,164,0.1) 0%, rgba(0,0,0,0) 70%)',
                        height: '400px',
                        borderRadius: '20px',
                        border: '1px solid rgba(255,255,255,0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        {/* Abstract visual placeholder */}
                        <div style={{
                            width: '200px',
                            height: '200px',
                            background: 'var(--color-primary)',
                            filter: 'blur(80px)',
                            opacity: '0.5'
                        }}></div>
                        <h3 style={{ position: 'absolute', fontSize: '2rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '5px' }}>Future</h3>
                    </div>
                </section>

                {/* Values Grid */}
                <section className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '50px', fontSize: '2.5rem' }}>Our Core Values</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
                        {[
                            { title: 'Innovation', desc: 'Constantly pushing the boundaries of what is possible in fintech.' },
                            { title: 'Security', desc: 'Uncompromising standards to protect every single transaction.' },
                            { title: 'Transparency', desc: 'No hidden fees. Clear, honest pricing for everyone.' }
                        ].map((item, idx) => (
                            <div key={idx} style={{
                                background: 'var(--color-bg-card)',
                                padding: '40px',
                                borderRadius: '16px',
                                border: '1px solid rgba(255,255,255,0.05)'
                            }}>
                                <h3 style={{ color: 'var(--color-primary)', marginBottom: '15px', fontSize: '1.5rem' }}>{item.title}</h3>
                                <p style={{ color: 'var(--color-text-muted)' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
            <Footer />
        </div>
    );
};

export default About;
