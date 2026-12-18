

function Contact() {
    return (
        <div className="contact-page">

            {/* Page Heading */}
            <section className="contact-hero">
                <span className="contact-label">GET IN TOUCH</span>
                <h1>We'd Love to <span>Hear From You.</span></h1>
                <p>
                    Have a question, suggestion, or need assistance?
                    We're always happy to help.
                </p>
            </section>

            {/* Contact Content */}
            <section className="contact-container">

                {/* Contact Information */}
                <div className="contact-info">
                    <h2>Let's Talk</h2>
                    <p>
                        Our team is here to make your shopping experience
                        simple and enjoyable.
                    </p>

                    <div className="contact-detail">
                        <div className="contact-icon">✉</div>
                        <div>
                            <h4>Email Us</h4>
                            <p>support@shop.com</p>
                        </div>
                    </div>

                    <div className="contact-detail">
                        <div className="contact-icon">☎</div>
                        <div>
                            <h4>Call Us</h4>
                            <p>+91 98765 43210</p>
                        </div>
                    </div>

                    <div className="contact-detail">
                        <div className="contact-icon">⌖</div>
                        <div>
                            <h4>Visit Us</h4>
                            <p>Chennai, Tamil Nadu, India</p>
                        </div>
                    </div>

                    <div className="contact-social">
                        <h4>Follow Us</h4>
                        <div className="social-links">
                            <a href="https://instagram.com">Instagram</a>
                            <a href="https://facebook.com">Facebook</a>
                            <a href="https://pinterest.com">Pinterest</a>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="contact-form-wrapper">
                    <h2>Send Us a Message</h2>
                    <p>Fill out the form below and we'll get back to you.</p>

                    <form className="contact-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>Your Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                />
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Subject</label>
                            <input
                                type="text"
                                placeholder="How can we help?"
                            />
                        </div>

                        <div className="form-group">
                            <label>Your Message</label>
                            <textarea
                                rows="5"
                                placeholder="Write your message here..."
                            ></textarea>
                        </div>

                        <button type="submit" className="contact-submit">
                            Send Message →
                        </button>
                    </form>
                </div>

            </section>

        </div>
    );
}

export default Contact;
