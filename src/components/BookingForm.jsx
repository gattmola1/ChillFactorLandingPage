import React, { useState } from 'react';

const BookingForm = () => {
    const [formData, setFormData] = useState({
        date: '',
        guests: '',
        package: 'classic',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Booking request simulated! In a real app, this would send an email.');
    };

    const inputStyle = {
        width: '100%',
        padding: '1rem',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '1rem',
        fontFamily: 'inherit',
        marginBottom: '1.5rem',
        backgroundColor: 'rgba(255, 255, 255, 0.9)'
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '0.5rem',
        fontWeight: '600',
        color: 'var(--color-secondary)'
    };

    return (
        <section id="booking" className="section container">
            <div style={{ maxWidth: '700px', margin: '0 auto' }}>
                <h2 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Book Your Event</h2>
                <p className="text-center" style={{ marginBottom: '3rem', color: '#666' }}>
                    Ready to add the chill factor? Fill out the form below and we'll get back to you within 24 hours.
                </p>

                <form onSubmit={handleSubmit} className="glass" style={{ padding: '3rem', borderRadius: '16px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div>
                            <label style={labelStyle}>Event Date</label>
                            <input
                                type="date"
                                name="date"
                                required
                                style={inputStyle}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label style={labelStyle}>Estimated Guest Count</label>
                            <input
                                type="number"
                                name="guests"
                                placeholder="e.g. 150"
                                required
                                style={inputStyle}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label style={labelStyle}>Package Choice</label>
                        <select
                            name="package"
                            style={inputStyle}
                            onChange={handleChange}
                            defaultValue="classic"
                        >
                            <option value="classic">Package A: The Classic ($3/stick)</option>
                            <option value="premium">Package B: The Premium ($5.50/stick)</option>
                            <option value="custom">I need a custom quote</option>
                        </select>
                    </div>

                    <div>
                        <label style={labelStyle}>Additional Details</label>
                        <textarea
                            name="message"
                            rows="4"
                            placeholder="Tell us about your event vibe, location, or special requests..."
                            style={{ ...inputStyle, resize: 'vertical' }}
                            onChange={handleChange}
                        ></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', fontSize: '1.1rem' }}>
                        Request Booking
                    </button>
                </form>
            </div>
        </section>
    );
};

export default BookingForm;
