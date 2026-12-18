
import { Link } from 'react-router';

function Categories() {

    const categories = [
        {
            id: 1,
            name: 'Fashion',
            count: '120 Products',
            image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800'
        },
        {
            id: 2,
            name: 'Accessories',
            count: '85 Products',
            image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800'
        },
        {
            id: 3,
            name: 'Jewellery',
            count: '65 Products',
            image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800'
        },
        {
            id: 4,
            name: 'Lifestyle',
            count: '90 Products',
            image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800'
        },
        {
            id: 5,
            name: 'Footwear',
            count: '75 Products',
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'
        },
        {
            id: 6,
            name: 'Bags',
            count: '50 Products',
            image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800'
        }
    ];

    return (
        <div className="categories-page">

            {/* Header */}
            <section className="categories-header">
                <span>EXPLORE OUR COLLECTION</span>
                <h1>Shop by <strong>Categories.</strong></h1>
                <p>
                    Discover thoughtfully selected collections
                    designed to complement your everyday style.
                </p>
            </section>

            {/* Category Cards */}
            <section className="categories-grid">

                {categories.map((category) => (
                    <div className="category-page-card" key={category.id}>

                        <img
                            src={category.image}
                            alt={category.name}
                        />

                        <div className="category-overlay">
                            <div>
                                <h2>{category.name}</h2>
                                <p>{category.count}</p>
                            </div>

                            <Link to="/shop">
                                Explore →
                            </Link>
                        </div>

                    </div>
                ))}

            </section>

        </div>
    );
}

export default Categories;
