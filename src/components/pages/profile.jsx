
import { useState } from 'react';
import { Link } from 'react-router';

function Profile() {

    const [activeTab, setActiveTab] = useState('profile');
    const [isEditing, setIsEditing] = useState(false);

    const [user, setUser] = useState({
        name: 'Priya Sharma',
        email: 'priya@example.com',
        phone: '+91 98765 43210',
        gender: 'Female',
        birthday: '2000-05-15'
    });

    const [formData, setFormData] = useState(user);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSave = (e) => {
        e.preventDefault();
        setUser(formData);
        setIsEditing(false);
    };

    const menuItems = [
        { id: 'profile', icon: '♙', label: 'My Profile' },
        { id: 'orders', icon: '▤', label: 'My Orders' },
        { id: 'wishlist', icon: '♡', label: 'My Wishlist' },
        { id: 'addresses', icon: '⌖', label: 'Saved Addresses' },
        { id: 'password', icon: '🔒', label: 'Change Password' }
    ];

    return (
        <div className="profile-page">

            {/* Header */}
            <section className="profile-header">
                <span>MY ACCOUNT</span>
                <h1>Welcome Back, <strong>{user.name.split(' ')[0]}.</strong></h1>
                <p>Manage your account and shopping activities.</p>
            </section>

            <div className="profile-container">

                {/* Sidebar */}
                <aside className="profile-sidebar">

                    <div className="profile-user">
                        <div className="profile-avatar">
                            {user.name.charAt(0).toUpperCase()}
                        </div>

                        <h3>{user.name}</h3>
                        <p>{user.email}</p>
                    </div>

                    <div className="profile-menu">
                        {menuItems.map((item) => (
                            <button
                                key={item.id}
                                className={activeTab === item.id ? 'active' : ''}
                                onClick={() => {
                                    setActiveTab(item.id);
                                    setIsEditing(false);
                                }}
                            >
                                <span>{item.icon}</span>
                                {item.label}
                                <span className="menu-arrow">›</span>
                            </button>
                        ))}
                    </div>

                    <button
                        className="profile-logout"
                        onClick={() => alert('Connect logout to your authentication API')}
                    >
                        ↪ Logout
                    </button>

                </aside>

                {/* Main Content */}
                <main className="profile-content">

                    {/* My Profile */}
                    {activeTab === 'profile' && (
                        <div>
                            <div className="profile-content-heading">
                                <div>
                                    <h2>Personal Information</h2>
                                    <p>Manage your personal details.</p>
                                </div>

                                {!isEditing && (
                                    <button
                                        className="edit-profile-btn"
                                        onClick={() => {
                                            setFormData(user);
                                            setIsEditing(true);
                                        }}
                                    >
                                        Edit Profile
                                    </button>
                                )}
                            </div>

                            <form onSubmit={handleSave} className="profile-form">

                                <div className="profile-form-grid">
                                    <div className="profile-field">
                                        <label>Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            required
                                        />
                                    </div>

                                    <div className="profile-field">
                                        <label>Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            required
                                        />
                                    </div>

                                    <div className="profile-field">
                                        <label>Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                        />
                                    </div>

                                    <div className="profile-field">
                                        <label>Gender</label>
                                        <select
                                            name="gender"
                                            value={formData.gender}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                        >
                                            <option value="Female">Female</option>
                                            <option value="Male">Male</option>
                                            <option value="Other">Other</option>
                                            <option value="Prefer not to say">Prefer not to say</option>
                                        </select>
                                    </div>

                                    <div className="profile-field">
                                        <label>Date of Birth</label>
                                        <input
                                            type="date"
                                            name="birthday"
                                            value={formData.birthday}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                        />
                                    </div>
                                </div>

                                {isEditing && (
                                    <div className="profile-form-actions">
                                        <button type="submit" className="save-profile-btn">
                                            Save Changes
                                        </button>

                                        <button
                                            type="button"
                                            className="cancel-profile-btn"
                                            onClick={() => {
                                                setFormData(user);
                                                setIsEditing(false);
                                            }}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                )}

                            </form>
                        </div>
                    )}

                    {/* Orders */}
                    {activeTab === 'orders' && (
                        <div className="profile-tab-content">
                            <h2>My Orders</h2>
                            <p className="tab-description">Track and manage your recent purchases.</p>

                            <div className="empty-profile-state">
                                <span>▤</span>
                                <h3>No orders yet</h3>
                                <p>You haven't placed any orders yet.</p>
                                <Link to="/shop">Start Shopping →</Link>
                            </div>
                        </div>
                    )}

                    {/* Wishlist */}
                    {activeTab === 'wishlist' && (
                        <div className="profile-tab-content">
                            <h2>My Wishlist</h2>
                            <p className="tab-description">Your favourite products in one place.</p>

                            <div className="empty-profile-state">
                                <span>♡</span>
                                <h3>Your wishlist is empty</h3>
                                <p>Save products you love and find them here.</p>
                                <Link to="/shop">Explore Products →</Link>
                            </div>
                        </div>
                    )}

                    {/* Addresses */}
                    {activeTab === 'addresses' && (
                        <div className="profile-tab-content">
                            <div className="profile-content-heading">
                                <div>
                                    <h2>Saved Addresses</h2>
                                    <p className="tab-description">Manage your delivery addresses.</p>
                                </div>

                                <button
                                    className="edit-profile-btn"
                                    onClick={() => alert('Address form will be added next')}
                                >
                                    + Add Address
                                </button>
                            </div>

                            <div className="empty-profile-state">
                                <span>⌖</span>
                                <h3>No saved addresses</h3>
                                <p>Add an address for faster checkout.</p>
                            </div>
                        </div>
                    )}

                    {/* Password */}
                    {activeTab === 'password' && (
                        <div className="profile-tab-content">
                            <h2>Change Password</h2>
                            <p className="tab-description">Keep your account secure.</p>

                            <form
                                className="password-form"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    alert('Connect this form to your password update API');
                                }}
                            >
                                <div className="profile-field">
                                    <label>Current Password</label>
                                    <input type="password" placeholder="Enter current password" required />
                                </div>

                                <div className="profile-field">
                                    <label>New Password</label>
                                    <input type="password" placeholder="Enter new password" required />
                                </div>

                                <div className="profile-field">
                                    <label>Confirm New Password</label>
                                    <input type="password" placeholder="Confirm new password" required />
                                </div>

                                <button type="submit" className="save-profile-btn">
                                    Update Password
                                </button>
                            </form>
                        </div>
                    )}

                </main>

            </div>

        </div>
    );
}

export default Profile;
