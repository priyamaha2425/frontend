
const testimonials = [
    {
        id: 1,
        name: "Ananya Sharma",
        location: "Chennai, India",
        review: "Absolutely love the quality and design. Everything feels premium, elegant and thoughtfully selected.",
        rating: 5,
        initial: "A"
    },
    {
        id: 2,
        name: "Meera Krishnan",
        location: "Bangalore, India",
        review: "The shopping experience was smooth, and the product quality exceeded my expectations.",
        rating: 5,
        initial: "M"
    },
    {
        id: 3,
        name: "Riya Patel",
        location: "Mumbai, India",
        review: "Beautiful collection and excellent attention to detail. Definitely shopping here again!",
        rating: 5,
        initial: "R"
    }
];

function Testimonials() {
    return (
        <section className="testimonials-section">

            <div className="testimonial-heading">
                <span className="section-tag">KIND WORDS</span>
                <h2>What Our Customers Say</h2>
                <p>Real experiences from our happy customers.</p>
            </div>

            <div className="testimonials-grid">
                {testimonials.map((item) => (
                    <div className="testimonial-card" key={item.id}>

                        <div className="testimonial-stars">
                            {"★".repeat(item.rating)}
                        </div>

                        <p className="testimonial-review">
                            “{item.review}”
                        </p>

                        <div className="testimonial-customer">
                            <div className="customer-avatar">
                                {item.initial}
                            </div>

                            <div>
                                <h4>{item.name}</h4>
                                <span>{item.location}</span>
                            </div>
                        </div>

                    </div>
                ))}
            </div>

        </section>
    );
}

export default Testimonials;
