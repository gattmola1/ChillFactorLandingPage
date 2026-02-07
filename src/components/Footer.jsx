import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--color-secondary)', color: 'white', paddingTop: '4rem', paddingBottom: '2rem' }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '3rem',
                    marginBottom: '3rem'
                }}>
                    {/* Service Area */}
                    <div>
                        <h4 style={{ color: 'var(--color-primary)', marginBottom: '1.5rem', fontSize: '1.2rem' }}>Service Area</h4>
                        <ul style={{ listStyle: 'none', color: '#ccc' }}>
                            <li style={{ marginBottom: '0.5rem' }}>Greater Metro Area</li>
                            <li style={{ marginBottom: '0.5rem' }}>Downtown District</li>
                            <li style={{ marginBottom: '0.5rem' }}>North Shore Suburbs</li>
                            <li style={{ marginBottom: '0.5rem' }}>West Side Corporate Parks</li>
                        </ul>
                    </div>

                    {/* Contact & Social */}
                    <div>
                        <h4 style={{ color: 'var(--color-primary)', marginBottom: '1.5rem', fontSize: '1.2rem' }}>Connect With Us</h4>
                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                            {/* Social Placeholders */}
                            {['Instagram', 'LinkedIn', 'Facebook'].map(social => (
                                <div key={social} style={{
                                    width: '40px',
                                    height: '40px',
                                    background: 'rgba(255,255,255,0.1)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer'
                                }}>
                                    {social[0]}
                                </div>
                            ))}
                        </div>
                        <p style={{ color: '#ccc' }}>hello@thechillfactor.com</p>
                        <p style={{ color: '#ccc' }}>(555) 123-4567</p>
                    </div>

                    {/* Map Embed */}
                    <div>
                        <h4 style={{ color: 'var(--color-primary)', marginBottom: '1.5rem', fontSize: '1.2rem' }}>Find Us</h4>
                        <div style={{
                            width: '100%',
                            height: '200px',
                            backgroundColor: '#333',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#666',
                            border: '1px solid #444'
                        }}>
                            Google Maps Embed Placeholder
                        </div>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    paddingTop: '2rem',
                    textAlign: 'center',
                    color: '#888',
                    fontSize: '0.9rem'
                }}>
                    &copy; {new Date().getFullYear()} The Chill Factor. All rights reserved. <br />
                    <span style={{ fontSize: '0.8rem' }}>Designed with chill vibes.</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
