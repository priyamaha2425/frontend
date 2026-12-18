
import { useState } from 'react';
import {
    FiSearch,
    FiShoppingBag,
    FiUser,
    FiMenu,
    FiX,
    FiHeart
} from 'react-icons/fi';

import {Link } from "react-router";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="navbar">

            <div className="navbar-container">

                {/* Logo */}
                <a href="/" className="navbar-logo">
                    SHOP<span>.</span>
                </a>

                {/* Navigation Links */}
                <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>

                    <a href="/" onClick={() => setMenuOpen(false)}>
                        Home
                    </a>

                    <Link to="/categories" className="nav-link">
                        Categories
                    </Link>

                    <Link to="/shop" className="nav-link">
                        Shop
                    </Link>


                    <Link to="/about-us" className="nav-link">
                        About Us
                    </Link>
                    <Link to="/contact-us" className="nav-link">
                        Contact
                    </Link>

            

                </nav>

                {/* Right Actions */}
                <div className="navbar-actions">

                    <button className="nav-icon" aria-label="Search">
                        <FiSearch />
                    </button>

                    <Link className="nav-icon" to="/profile" aria-label="Account">
                        <FiUser />
                    </Link>

                    <Link className="nav-icon" to="/wishlist" aria-label="Account">
                        <FiHeart  />
                        <span className="cart-count">0</span>
                    </Link>


                    <Link className="nav-icon cart-icon" to="/cart" aria-label="Shopping bag">
                        <FiShoppingBag />
                        <span className="cart-count">0</span>
                    </Link>




                </div>

                {/* Mobile Menu */}
                <button
                    className="mobile-menu"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <FiX /> : <FiMenu />}
                </button>

            </div>

        </header>
    );
}

export default Navbar;
