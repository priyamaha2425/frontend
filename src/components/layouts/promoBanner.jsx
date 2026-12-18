
function PromoBanner() {
    return (
        <section className="promo-section">
            <div className="promo-image">
                <img
                    src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1600"
                    alt="New fashion collection"
                />
            </div>

            <div className="promo-content">
                <span>THE SEASONAL EDIT</span>

                <h2>
                    A New Season. <br />
                    A New Perspective.
                </h2>

                <p>
                    Explore timeless styles and thoughtfully
                    selected essentials made for every moment.
                </p>

                <a href="/products" className="promo-btn">
                    Discover Collection <span>↗</span>
                </a>
            </div>
        </section>
    );
}

export default PromoBanner;
