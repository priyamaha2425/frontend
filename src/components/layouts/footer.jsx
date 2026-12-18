
function Footer() {
    return (
        <footer className="footer">

            <div className="footer-main">

                <div className="footer-brand">
                    <h2>SHOP<span class="logo">.</span></h2>

                    <p>
                        Discover thoughtfully curated pieces
                        designed to bring beauty and simplicity
                        into your everyday life.
                    </p>

                    <div className="footer-socials">
                        <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                        <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
                        <a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest</a>
                    </div>
                </div>

                <div className="footer-links">
                    <h4>EXPLORE</h4>
                    <a href="/">Home</a>
                    <a href="/shop">Shop</a>
                    <a href="/categories">Categories</a>
                    <a href="/about">About Us</a>
                    <a href="/contact">Contact</a>
                </div>

                <div className="footer-links">
                    <h4>CUSTOMER CARE</h4>
                    <a href="/account">My Account</a>
                    <a href="/orders">Track Order</a>
                    <a href="/shipping">Shipping Information</a>
                    <a href="/returns">Returns & Refunds</a>
                    <a href="/faq">FAQs</a>
                </div>

                <div className="footer-contact">
                    <h4>GET IN TOUCH</h4>
                    <p>Email: support@example.com</p>
                    <p>Phone: +91 98765 43210</p>
                    <p>Monday – Saturday</p>
                    <p>9:00 AM – 6:00 PM</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 LUMIÈRE. All rights reserved.</p>

                <div>
                    <a href="/privacy">Privacy Policy</a>
                    <a href="/terms">Terms & Conditions</a>
                </div>

                <span>Designed with elegance.</span>
            </div>

        </footer>
    );
}

export default Footer;
