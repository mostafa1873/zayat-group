import { Outlet } from 'react-router-dom';
import Footer from '../Footer/Footer';
import Navbar from '../Navbar/Navbar';
import style from './Layout.module.css';
import WhatsAppBubble from '../WhatsAppBubble/WhatsAppBubble';

export default function Layout() {

    return (
        <>
            <Navbar />
            <div className='container mx-auto'>
                <Outlet></Outlet>
            </div>
            <WhatsAppBubble />
            <Footer />
        </>
    );
}