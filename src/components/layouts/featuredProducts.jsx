
const products = [
    {
        id: 1,
        name: "Classic Everyday Handbag",
        category: "Accessories",
        price: 2499,
        oldPrice: 3299,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
        badge: "BESTSELLER"
    },
    {
        id: 2,
        name: "Minimal Gold Necklace",
        category: "Jewellery",
        price: 1899,
        oldPrice: 2499,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700",
        badge: "NEW"
    },
    {
        id: 3,
        name: "Premium Casual Outfit",
        category: "Fashion",
        price: 2999,
        oldPrice: 3999,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
        badge: ""
    },
    {
        id: 4,
        name: "Elegant Women's Watch",
        category: "Accessories",
        price: 3499,
        oldPrice: 4299,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
        badge: "POPULAR"
    }
];

function FeaturedProducts() {
    return (
        <section className="featured-section">

            <div className="featured-heading">
                <div>
                    <span className="section-tag">
                        HANDPICKED FOR YOU
                    </span>
                    <h2>Featured Products</h2>
                    <p>Discover our most loved pieces.</p>
                </div>

                <a href="/products" className="view-products">
                    View All Products →
                </a>
            </div>

            <div className="products-grid">
                {products.map((product) => (
                    <div className="product-card" key={product.id}>

                        <div className="product-image">
                            <img
                                src={product.image}
                                alt={product.name}
                            />

                            {product.badge && (
                                <span className="product-badge">
                                    {product.badge}
                                </span>
                            )}

                            <button
                                className="wishlist-btn"
                                aria-label="Add to wishlist"
                            >
                                ♡
                            </button>

                            <button className="quick-add-btn">
                                Quick Add +
                            </button>
                        </div>

                        <div className="product-details">
                            <span className="product-category">
                                {product.category}
                            </span>

                            <h3>{product.name}</h3>

                            <div className="product-price">
                                <span>₹{product.price.toLocaleString("en-IN")}</span>
                                <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
                            </div>
                        </div>

                    </div>
                ))}
            </div>

        </section>
    );
}

export default FeaturedProducts;
