import React from 'react';

const Gallery = () => {
    const images = [
        { label: "Product Shot 1 (Close-up)", bg: "#e0f2f1" },
        { label: "Event Action Shot 1", bg: "#e8eaf6" },
        { label: "Product Shot 2 (Flavor Array)", bg: "#fce4ec" },
        { label: "Event Setup Wide", bg: "#f3e5f5" },
        { label: "Happy Client Interaction", bg: "#fff3e0" },
        { label: "Detailed Toppings Shot", bg: "#e1f5fe" },
    ];

    return (
        <section className="section container">
            <h2 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>
                See The Chill Factor in Action
            </h2>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem'
            }}>
                {images.map((img, i) => (
                    <div key={i} style={{
                        aspectRatio: '1 / 1',
                        backgroundColor: img.bg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        position: 'relative'
                    }}>
                        <span style={{
                            color: '#888',
                            fontWeight: '500',
                            padding: '1rem',
                            textAlign: 'center',
                            border: '2px dashed #ccc',
                            borderRadius: '8px'
                        }}>
                            {img.label}<br />
                            <small>(Upload Photo Here)</small>
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Gallery;
