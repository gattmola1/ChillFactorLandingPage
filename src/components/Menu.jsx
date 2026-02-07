import React from 'react';

const Menu = () => {
    return (
        <section className="section" style={{ backgroundColor: 'var(--color-accent)' }}>
            <div className="container">
                <h2 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>
                    Packages & Pricing
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                    gap: '2rem',
                    maxWidth: '900px',
                    margin: '0 auto'
                }}>
                    {/* Package A */}
                    <div className="glass" style={{
                        padding: '3rem',
                        borderRadius: '16px',
                        border: '2px solid transparent',
                        display: 'flex',
                        flexDirection: 'column'
                    }}>
                        <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>The Classic</h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--color-secondary)', marginBottom: '1.5rem' }}>
                            $3.00 <span style={{ fontSize: '1rem', fontWeight: '400', color: '#666' }}>/ stick</span>
                        </div>
                        <ul style={{ listStyle: 'none', marginBottom: '2rem', flex: 1 }}>
                            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ marginRight: '0.5rem', color: 'var(--color-secondary)' }}>✓</span> 100 Minimum Order
                            </li>
                            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ marginRight: '0.5rem', color: 'var(--color-secondary)' }}>✓</span> 2 Hours of Service Included
                            </li>
                            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ marginRight: '0.5rem', color: 'var(--color-secondary)' }}>✓</span> Professional Attendant
                            </li>
                            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ marginRight: '0.5rem', color: 'var(--color-secondary)' }}>✓</span> Standard Flavors
                            </li>
                        </ul>
                        <button className="btn btn-outline" style={{ width: '100%' }}>Select Classic</button>
                    </div>

                    {/* Package B */}
                    <div className="glass-dark" style={{
                        padding: '3rem',
                        borderRadius: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        position: 'relative',
                        transform: 'scale(1.02)'
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: '-12px',
                            right: '20px',
                            background: 'var(--color-primary)',
                            color: 'var(--color-secondary)',
                            padding: '0.25rem 1rem',
                            borderRadius: '20px',
                            fontSize: '0.875rem',
                            fontWeight: '700'
                        }}>MOST POPULAR</div>
                        <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', color: 'white' }}>The Premium</h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
                            $5.50 <span style={{ fontSize: '1rem', fontWeight: '400', color: '#ccc' }}>/ stick</span>
                        </div>
                        <ul style={{ listStyle: 'none', marginBottom: '2rem', flex: 1, color: '#e0e0e0' }}>
                            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ marginRight: '0.5rem', color: 'var(--color-primary)' }}>✓</span> 100 Minimum Order
                            </li>
                            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ marginRight: '0.5rem', color: 'var(--color-primary)' }}>✓</span> 2 Hours of Service Included
                            </li>
                            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ marginRight: '0.5rem', color: 'var(--color-primary)' }}>✓</span> Premium Dipped & Topped Pops
                            </li>
                            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ marginRight: '0.5rem', color: 'var(--color-primary)' }}>✓</span> Custom Branded Stick Options
                            </li>
                        </ul>
                        <button className="btn btn-primary" style={{ width: '100%', border: 'none' }}>Select Premium</button>
                    </div>
                </div>

                <div className="text-center" style={{ marginTop: '3rem' }}>
                    <div className="glass" style={{ display: 'inline-block', padding: '1rem 2rem', borderRadius: '12px' }}>
                        <strong>Need more time?</strong> Overtime rate: <span style={{ color: 'var(--color-secondary)', fontWeight: '700' }}>$75/hr</span> past the initial 2 hours.
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Menu;
