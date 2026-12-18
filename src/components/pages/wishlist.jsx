
import { useState } from 'react';
import { Link } from 'react-router';

function Wishlist() {

    const [wishlist, setWishlist] = useState([
        {
            id: 1,
            name: 'Classic Beige Blazer',
            category: 'Fashion',
            price: 2499,
            oldPrice: 3499,
            image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600'
        },
        {
            id: 2,
            name: 'Minimal Leather Handbag',
            category: 'Bags',
            price: 1899,
            oldPrice: 2499,
            image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600'
        },
        {
            id: 3,
            name: 'Elegant Gold Necklace',
            category: 'Jewellery',
            price: 1299,
            oldPrice: 1799,
            image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600'
        },
        {
            id: 4,
            name: 'Premium Casual Sneakers',
            category: 'Footwear',
            price: 2199,
            oldPrice: 2999,
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'
        }
    ]);

    const removeWishlist = (id) => {
        setWishlist((items) =>
            items.filter((item) => item.id !== id)
        );
    };

    const addToCart = (product) => {
        alert(`${product.name} added to cart!`);
    };

    return (
        <div className="wishlist-page">

            {/* Header */}
            <section className="wishlist-header">
                <span>YOUR FAVOURITES</span>
                <h1>My <strong>Wishlist.</strong></h1>
                <p>All the things you love, saved in one place.</p>
            </section>

            <div className="wishlist-container">

                <div className="wishlist-topbar">
                    <div>
                        <h2>Saved Items</h2>
                        <p>{wishlist.length} products in your wishlist</p>
                    </div>

                    <Link to="/shop" className="wishlist-continue">
                        Continue Shopping →
                    </Link>
                </div>

                {wishlist.length > 0 ? (

                    <div className="wishlist-grid">

                        {wishlist.map((product) => (
                            <div className="wishlist-card" key={product.id}>

                                <div className="wishlist-image">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                    />

                                    <button
                                        className="wishlist-remove"
                                        onClick={() => removeWishlist(product.id)}
                                        aria-label={`Remove ${product.name} from wishlist`}
                                    >
                                        ×
                                    </button>
                                </div>

                                <div className="wishlist-info">
                                    <span>{product.category}</span>
                                    <h3>{product.name}</h3>

                                    <div className="wishlist-prices">
                                        <strong>
                                            ₹{product.price.toLocaleString('en-IN')}
                                        </strong>
                                        <del>
                                            ₹{product.oldPrice.toLocaleString('en-IN')}
                                        </del>
                                    </div>

                                    <button
                                        className="wishlist-cart-btn"
                                        onClick={() => addToCart(product)}
                                    >
                                        Add to Cart +
                                    </button>
                                </div>

                            </div>
                        ))}

                    </div>

                ) : (

                    <div className="wishlist-empty">
                        <div className="wishlist-empty-icon">♡</div>
                        <h2>Your wishlist is empty</h2>
                        <p>
                            You haven't saved any products yet.
                            Explore our collection and save your favourites.
                        </p>

                        <Link to="/shop">
                            Explore Products →
                        </Link>
                    </div>

                )}

            </div>

        </div>
    );
}

export default Wishlist;
