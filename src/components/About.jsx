import React from 'react';

const About = () => {
    const cards = [
        {
            title: "Corporate Events",
            icon: "🏢",
            description: "Elevate your next team building, product launch, or client appreciation event. We bring a refreshing, professional touch that HR and executives love."
        },
        {
            title: "Private Parties",
            icon: "🎉",
            description: "From weddings to kids' birthdays, we add a cool factor that guests of all ages will remember. Clean, self-contained fun with zero mess for you."
        },
        {
            title: "Random Acts of Kindness",
            icon: "❤️",
            description: "Sponsor a cart for community service or charity events. Perfect for brand activation and giving back to the community in a sweet way."
        }
    ];

    return (
        <section className="section container">
            <div className="text-center" style={{ marginBottom: '4rem' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>The Professional Edge</h2>
                <p style={{ maxWidth: '600px', margin: '0 auto', color: '#555' }}>
                    Sophisticated service. Reliable execution. Refreshing experiences.
                    We aren't just a popsicle cart; we are a premium catering solution.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem'
            }}>
                {cards.map((card, index) => (
                    <div key={index} className="glass" style={{
                        padding: '2.5rem',
                        borderRadius: '16px',
                        textAlign: 'center',
                        transition: 'transform 0.3s ease',
                    }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{card.icon}</div>
                        <h3 style={{ marginBottom: '1rem' }}>{card.title}</h3>
                        <p style={{ color: '#666' }}>{card.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default About;
