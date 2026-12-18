
function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <span className="hero-tag">
                    NEW COLLECTION 2026
                </span>

                <h1>
                    Elegance in <br />
                    Every Detail.
                </h1>

                <p>
                    Discover thoughtfully curated pieces
                    designed to bring beauty and simplicity
                    into your everyday life.
                </p>

                <div className="hero-buttons">
                    <button className="shop-btn">
                        Shop Collection
                    </button>

                    <button className="explore-btn">
                        Explore More →
                    </button>
                </div>

                <div className="hero-footer">
                    <span>01 — 03</span>
                    <span>Curated for modern living</span>
                </div>
            </div>

            <div className="hero-image">
                <img
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
                    alt="Modern fashion collection"
                />
                <div className="image-caption">
                    <span>THE NEW EDIT</span>
                    <span>Discover the collection ↗</span>
                </div>
            </div>
        </section>
    );
}

export default Hero;
