import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const blogPosts = [
    {
        title: "How AI is Reshaping Fintech in Bangladesh",
        date: "February 1, 2026",
        excerpt: "Artificial Intelligence is no longer a buzzword. Discover how AnnexaPay uses machine learning to predict market trends and optimize transaction routes in real-time.",
        category: "Technology"
    },
    {
        title: "The Silent Guardian: AI-Driven Fraud Detection",
        date: "January 28, 2026",
        excerpt: "Traditional rules-based fraud detection is obsolete. Learn how our behavioral analysis models stop 99.9% of fraudulent activities before they happen.",
        category: "Security"
    },
    {
        title: "Why Settlement Speed Matters for SMEs",
        date: "January 15, 2026",
        excerpt: "Cash flow is king. We explore the impact of T+1 settlement cycles on small business growth and why AnnexaPay prioritizes speed above all.",
        category: "Business"
    }
];

const Blog = () => {
    return (
        <div className="app">
            <Navbar />
            <div style={{ paddingTop: '80px', paddingBottom: '80px', minHeight: '100vh' }}>

                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '16px' }}>AnnexaPay <span className="text-gradient">Insights</span></h1>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>
                            Latest updates on Fintech, AI Security, and the Digital Economy.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                        {blogPosts.map((post, index) => (
                            <article key={index} style={{
                                background: 'var(--color-bg-card)',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                border: '1px solid rgba(255,255,255,0.05)',
                                transition: 'transform 0.3s ease'
                            }}
                                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                <div style={{ height: '200px', background: `linear-gradient(45deg, #0a0a0a, #1a1a1a)`, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <span style={{ fontSize: '3rem', opacity: 0.1, fontWeight: '800' }}>BLOG</span>
                                </div>
                                <div style={{ padding: '30px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '0.9rem', color: 'var(--color-primary)' }}>
                                        <span>{post.category}</span>
                                        <span style={{ color: 'var(--color-text-muted)' }}>{post.date}</span>
                                    </div>
                                    <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '15px', lineHeight: '1.4' }}>{post.title}</h2>
                                    <p style={{ color: 'var(--color-text-muted)', marginBottom: '20px', lineHeight: '1.6' }}>{post.excerpt}</p>
                                    <a href="#" style={{ color: '#fff', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                        Read Article &rarr;
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

            </div>
            <Footer />
        </div>
    );
};

export default Blog;
