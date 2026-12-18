
import { useState } from 'react';

function Newsletter() {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email.trim()) {
            alert('Please enter your email address');
            return;
        }

        alert('Thank you for subscribing!');
        setEmail('');
    };

    return (
        <section className="newsletter-section">
            <span className="newsletter-tag">STAY CONNECTED</span>

            <h2>Something Beautiful<br />Is Coming Your Way.</h2>

            <p>
                Subscribe to receive updates on new arrivals,
                exclusive offers and inspiration.
            </p>

            <form className="newsletter-form" onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <button type="submit">
                    Subscribe <span>→</span>
                </button>
            </form>

            <small>By subscribing, you agree to receive our updates.</small>
        </section>
    );
}

export default Newsletter;
