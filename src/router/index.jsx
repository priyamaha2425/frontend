import { createBrowserRouter } from "react-router";
import App from '../App';
import Home from "../components/pages/home";
import About from "../components/pages/aboutUs";
import Contact from "../components/pages/contactUs";
import Categories from "../components/pages/categories";
import Shop from "../components/pages/shop";
import Profile from "../components/pages/profile";
import Cart from "../components/pages/cart";
import Wishlist from "../components/pages/wishlist";

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: '/about-us',
                element: <About />
            },
            {
                path: '/contact-us',
                element: <Contact />
            },
            {
                path: '/categories',
                element: <Categories />
            },
            {
                path: '/shop',
                element: <Shop />
            },
            {
                path: '/profile',
                element: <Profile />
            },
            {
                path: '/cart',
                element: <Cart />
            },
            {
                path:"/wishlist",
                element:<Wishlist />
            }
         
        ]
    },
   
]);

export default router;