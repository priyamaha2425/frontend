

function About() {
    return (
        <main className="about-page">

            {/* Hero */}
            <section className="about-hero">
                <span className="about-tag">OUR STORY</span>
                <h1>
                    More Than Shopping.<br />
                    <span>A Way of Living.</span>
                </h1>
                <p>
                    We believe in thoughtful choices, timeless style
                    and beautiful things that make everyday life special.
                </p>
            </section>

            {/* Story */}
            <section className="about-story">
                <div className="about-story-image">
                    <img
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
                        alt="Our boutique collection"
                    />
                </div>

                <div className="about-story-content">
                    <span className="about-tag">WHO WE ARE</span>
                    <h2>Designed for the way you live.</h2>
                    <p>
                        SHOP is built around a simple idea: great products
                        should bring beauty, quality and convenience into
                        everyday life.
                    </p>
                    <p>
                        We carefully curate collections that combine
                        contemporary design with timeless appeal. Every
                        detail matters, from product selection to your
                        shopping experience.
                    </p>
                    <p>
                        Our goal is to make discovering your next favourite
                        product effortless and enjoyable.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="about-mission">
                <span className="about-tag">WHAT DRIVES US</span>
                <h2>Our Mission</h2>
                <p>
                    To make everyday shopping more meaningful through
                    thoughtfully selected products, quality experiences
                    and customer-first service.
                </p>
            </section>

            {/* Values */}
            <section className="about-values">
                <div className="about-values-heading">
                    <span className="about-tag">OUR VALUES</span>
                    <h2>What makes us different</h2>
                </div>

                <div className="values-grid">
                    <div className="value-card">
                        <span>01</span>
                        <h3>Quality First</h3>
                        <p>
                            We focus on products that offer quality,
                            usefulness and lasting value.
                        </p>
                    </div>

                    <div className="value-card">
                        <span>02</span>
                        <h3>Thoughtful Design</h3>
                        <p>
                            Every collection is selected with attention
                            to detail and modern aesthetics.
                        </p>
                    </div>

                    <div className="value-card">
                        <span>03</span>
                        <h3>Customer Focus</h3>
                        <p>
                            Your satisfaction and shopping experience
                            are at the heart of everything we do.
                        </p>
                    </div>
                </div>
            </section>

            {/* Closing Banner */}
            <section className="about-cta">
                <span>DISCOVER SOMETHING SPECIAL</span>
                <h2>Find your next favourite.</h2>
                <a href="/shop">Explore Collection ↗</a>
            </section>

        </main>
    );
}

export default About;
