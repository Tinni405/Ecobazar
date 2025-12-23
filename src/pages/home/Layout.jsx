import React from 'react';
import Navigation from '../../component/navigation/Navigation';
import Footer from '../../component/footer/Footer';
import { Outlet } from 'react-router';

const Layout = () => {
  return (
    <div>

         <Navigation />

        <Outlet />

        <Footer />
    </div>
  );
};

export default Layout;
