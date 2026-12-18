
import { useState } from 'react';
import { Link } from 'react-router';

function Cart() {

    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            name: 'Classic Beige Blazer',
            category: 'Fashion',
            price: 2499,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300'
        },
        {
            id: 2,
            name: 'Minimal Leather Handbag',
            category: 'Bags',
            price: 1899,
            quantity: 2,
            image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300'
        }
    ]);

    const [promoCode, setPromoCode] = useState('');
    const [discount, setDiscount] = useState(0);
    const [promoMessage, setPromoMessage] = useState('');

    const updateQuantity = (id, type) => {
        setCartItems((items) =>
            items.map((item) => {
                if (item.id === id) {
                    const newQuantity =
                        type === 'increase'
                            ? item.quantity + 1
                            : item.quantity - 1;

                    return {
                        ...item,
                        quantity: Math.max(1, newQuantity)
                    };
                }

                return item;
            })
        );
    };

    const removeItem = (id) => {
        setCartItems((items) =>
            items.filter((item) => item.id !== id)
        );
    };

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const shipping = subtotal === 0 || subtotal >= 3000 ? 0 : 99;
    const total = subtotal + shipping - discount;

    const applyPromo = () => {
        if (promoCode.trim().toUpperCase() === 'WELCOME10' && subtotal > 0) {
            const newDiscount = Math.round(subtotal * 0.10);
            setDiscount(newDiscount);
            setPromoMessage('10% discount applied successfully!');
        } else {
            setDiscount(0);
            setPromoMessage('Invalid promo code. Try WELCOME10.');
        }
    };

    return (
        <div className="cart-page">

            {/* Header */}
            <section className="cart-header">
                <span>YOUR SHOPPING BAG</span>
                <h1>Shopping <strong>Cart.</strong></h1>
                <p>Review your items before proceeding to checkout.</p>
            </section>

            <div className="cart-container">

                {cartItems.length > 0 ? (

                    <div className="cart-layout">

                        {/* Cart Items */}
                        <div className="cart-items-section">

                            <div className="cart-items-heading">
                                <h2>Your Items ({cartItems.length})</h2>
                                <span>Price</span>
                            </div>

                            {cartItems.map((item) => (
                                <div className="cart-item" key={item.id}>

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                    />

                                    <div className="cart-item-details">
                                        <span>{item.category}</span>
                                        <h3>{item.name}</h3>

                                        <div className="cart-quantity">
                                            <button
                                                onClick={() => updateQuantity(item.id, 'decrease')}
                                            >
                                                −
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                onClick={() => updateQuantity(item.id, 'increase')}
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button
                                            className="remove-item"
                                            onClick={() => removeItem(item.id)}
                                        >
                                            Remove
                                        </button>
                                    </div>

                                    <div className="cart-item-price">
                                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                    </div>

                                </div>
                            ))}

                            <Link to="/shop" className="continue-shopping">
                                ← Continue Shopping
                            </Link>

                        </div>

                        {/* Order Summary */}
                        <aside className="cart-summary">

                            <h2>Order Summary</h2>

                            <div className="promo-section">
                                <label>Promo Code</label>

                                <div className="promo-input">
                                    <input
                                        type="text"
                                        placeholder="Enter code"
                                        value={promoCode}
                                        onChange={(e) => setPromoCode(e.target.value)}
                                    />

                                    <button onClick={applyPromo}>
                                        Apply
                                    </button>
                                </div>

                                {promoMessage && (
                                    <p className="promo-message">
                                        {promoMessage}
                                    </p>
                                )}
                            </div>

                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>₹{subtotal.toLocaleString('en-IN')}</span>
                            </div>

                            <div className="summary-row">
                                <span>Shipping</span>
                                <span>
                                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                                </span>
                            </div>

                            {discount > 0 && (
                                <div className="summary-row discount-row">
                                    <span>Discount</span>
                                    <span>- ₹{discount.toLocaleString('en-IN')}</span>
                                </div>
                            )}

                            <div className="summary-total">
                                <span>Total</span>
                                <strong>₹{total.toLocaleString('en-IN')}</strong>
                            </div>

                            <button
                                className="checkout-btn"
                                onClick={() => alert('Checkout page will be connected next')}
                            >
                                Proceed to Checkout →
                            </button>

                            <p className="shipping-note">
                                Free shipping on orders above ₹3,000.
                            </p>

                            <div className="secure-checkout">
                                🔒 Secure Checkout
                            </div>

                        </aside>

                    </div>

                ) : (

                    <div className="empty-cart">
                        <div className="empty-cart-icon">🛍</div>
                        <h2>Your cart is empty</h2>
                        <p>Looks like you haven't added anything to your cart yet.</p>
                        <Link to="/shop">Start Shopping →</Link>
                    </div>

                )}

            </div>

        </div>
    );
}

export default Cart;
