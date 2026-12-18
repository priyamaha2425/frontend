import Hero from "../layouts/hero";
import Categories from "../layouts/categories";
import FeaturedProducts from "../layouts/featuredProducts";
import PromoBanner from "../layouts/promoBanner";
import Testimonials from "../layouts/testimonials";
import Newsletter from "../layouts/newsletter";



function Home(params) {
    return(
        <>
        <Hero />
        <Categories />
        <FeaturedProducts />
        <PromoBanner />
        <Testimonials />
        <Newsletter />
        </>
    )   
}



export default Home;