// App.jsx
import { Outlet } from 'react-router';
import Navbar from './components/layouts/navbar';
import Footer from './components/layouts/Footer';

function App() {
    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />
        </>
    );
}

export default App;