
const categories = [
    {
        id: 1,
        name: "Fashion",
        count: "120 Products",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700"
    },
    {
        id: 2,
        name: "Accessories",
        count: "85 Products",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700"
    },
    {
        id: 3,
        name: "Jewellery",
        count: "64 Products",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700"
    },
    {
        id: 4,
        name: "Lifestyle",
        count: "92 Products",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700"
    }
];

function Categories() {
    return (
        <section className="categories-section">

            <div className="section-heading">
                <div>
                    <span className="section-tag">EXPLORE OUR COLLECTION</span>
                    <h2>Shop by Category</h2>
                </div>

                <a href="/categories">View All Categories →</a>
            </div>

            <div className="categories-grid">
                {categories.map((category) => (
                    <div className="category-card" key={category.id}>
                        <img
                            src={category.image}
                            alt={category.name}
                        />

                        <div className="category-overlay">
                            <div>
                                <h3>{category.name}</h3>
                                <p>{category.count}</p>
                            </div>

                            <span className="category-arrow">↗</span>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    );
}

export default Categories;
