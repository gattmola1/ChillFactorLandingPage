import React from 'react';

// Using a placeholder for now - should be replaced with generated image
// A sleek white minimalist popsicle cart at a high-end event
const HERO_IMAGE_URL = 'https://images.unsplash.com/photo-1560008581-09826d1de69e?q=80&w=2544&auto=format&fit=crop';

const Hero = () => {
    const scrollToBooking = () => {
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="hero" style={{
            position: 'relative',
            height: '100vh',
            minHeight: '600px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
        }}>
            {/* Background Image with Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: `url(${HERO_IMAGE_URL})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                zIndex: -1
            }} />
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'rgba(0,0,0,0.3)', // Slight overlay for text readability
                zIndex: -1
            }} />

            {/* Content */}
            <div className="container text-center">
                <div className="glass" style={{
                    display: 'inline-block',
                    padding: '3rem 4rem',
                    borderRadius: '16px',
                }}>
                    <h1 style={{
                        fontSize: '3.5rem',
                        marginBottom: '0.5rem',
                        color: 'var(--color-secondary)',
                        letterSpacing: '-1px'
                    }}>
                        THE CHILL FACTOR
                    </h1>
                    <p style={{
                        fontSize: '1.25rem',
                        marginBottom: '2rem',
                        color: '#333',
                        fontWeight: 500
                    }}>
                        Premium Artisan Popsicles & Event Catering
                    </p>
                    <button onClick={scrollToBooking} className="btn btn-primary">
                        Book Your Event
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
