
import { useState } from 'react';
import { Link } from 'react-router';

function Shop() {

    const products = [
        {
            id: 1,
            name: 'Classic Beige Blazer',
            category: 'Fashion',
            price: 2499,
            oldPrice: 3499,
            image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600',
            badge: 'BESTSELLER'
        },
        {
            id: 2,
            name: 'Minimal Leather Handbag',
            category: 'Bags',
            price: 1899,
            oldPrice: 2499,
            image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600',
            badge: 'NEW'
        },
        {
            id: 3,
            name: 'Elegant Gold Necklace',
            category: 'Jewellery',
            price: 1299,
            oldPrice: 1799,
            image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600',
            badge: ''
        },
        {
            id: 4,
            name: 'Premium Casual Sneakers',
            category: 'Footwear',
            price: 2199,
            oldPrice: 2999,
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
            badge: 'SALE'
        },
        {
            id: 5,
            name: 'Luxury Sunglasses',
            category: 'Accessories',
            price: 999,
            oldPrice: 1499,
            image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600',
            badge: ''
        },
        {
            id: 6,
            name: 'Modern Home Decor',
            category: 'Lifestyle',
            price: 1599,
            oldPrice: 1999,
            image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=600',
            badge: 'NEW'
        },
        {
            id: 7,
            name: 'Premium Wrist Watch',
            category: 'Accessories',
            price: 2999,
            oldPrice: 3999,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
            badge: ''
        },
        {
            id: 8,
            name: 'Everyday Tote Bag',
            category: 'Bags',
            price: 1499,
            oldPrice: 1999,
            image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600',
            badge: ''
        }
    ];

    const categories = [
        'All',
        'Fashion',
        'Bags',
        'Jewellery',
        'Footwear',
        'Accessories',
        'Lifestyle'
    ];

    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortBy, setSortBy] = useState('default');
    const [maxPrice, setMaxPrice] = useState(5000);
    const [wishlist, setWishlist] = useState([]);

    const toggleWishlist = (id) => {
        setWishlist((previous) =>
            previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id]
        );
    };

    let filteredProducts = products.filter((product) => {
        const categoryMatch =
            selectedCategory === 'All' ||
            product.category === selectedCategory;

        const priceMatch = product.price <= maxPrice;

        return categoryMatch && priceMatch;
    });

    if (sortBy === 'low-high') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'high-low') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    return (
        <div className="shop-page">

            {/* Page Header */}
            <section className="shop-header">
                <span>OUR COLLECTION</span>
                <h1>Find Your <strong>Style.</strong></h1>
                <p>
                    Explore our curated collection of timeless
                    essentials and everyday favourites.
                </p>
            </section>

            {/* Breadcrumb */}
            <div className="shop-breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <span>Shop</span>
            </div>

            <div className="shop-container">

                {/* Sidebar Filters */}
                <aside className="shop-sidebar">

                    <div className="filter-heading">
                        <h3>Filters</h3>
                        <button onClick={() => {
                            setSelectedCategory('All');
                            setMaxPrice(5000);
                        }}>
                            Clear All
                        </button>
                    </div>

                    <div className="filter-group">
                        <h4>Categories</h4>

                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`filter-category ${
                                    selectedCategory === category ? 'active' : ''
                                }`}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="filter-group">
                        <h4>Maximum Price</h4>

                        <input
                            type="range"
                            min="500"
                            max="5000"
                            step="100"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(Number(e.target.value))}
                        />

                        <div className="price-range">
                            <span>₹500</span>
                            <strong>₹{maxPrice}</strong>
                        </div>
                    </div>

                </aside>

                {/* Products Section */}
                <main className="shop-products">

                    <div className="shop-toolbar">
                        <p>
                            Showing <strong>{filteredProducts.length}</strong> products
                        </p>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="default">Default Sorting</option>
                            <option value="low-high">Price: Low to High</option>
                            <option value="high-low">Price: High to Low</option>
                            <option value="name">Name: A to Z</option>
                        </select>
                    </div>

                    <div className="shop-product-grid">

                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <div className="shop-product-card" key={product.id}>

                                    <div className="shop-product-image">
                                        {product.badge && (
                                            <span className="product-badge">
                                                {product.badge}
                                            </span>
                                        )}

                                        <button
                                            className={`wishlist-btn ${
                                                wishlist.includes(product.id) ? 'selected' : ''
                                            }`}
                                            onClick={() => toggleWishlist(product.id)}
                                        >
                                            {wishlist.includes(product.id) ? '♥' : '♡'}
                                        </button>

                                        <img
                                            src={product.image}
                                            alt={product.name}
                                        />

                                        <button className="quick-add-btn">
                                            Quick Add +
                                        </button>
                                    </div>

                                    <div className="shop-product-info">
                                        <span>{product.category}</span>
                                        <h3>{product.name}</h3>

                                        <div className="product-pricing">
                                            <strong>₹{product.price.toLocaleString('en-IN')}</strong>
                                            <del>₹{product.oldPrice.toLocaleString('en-IN')}</del>
                                        </div>
                                    </div>

                                </div>
                            ))
                        ) : (
                            <div className="no-products">
                                <h3>No products found</h3>
                                <p>Try changing your filters.</p>
                            </div>
                        )}

                    </div>

                </main>

            </div>

        </div>
    );
}

export default Shop;
