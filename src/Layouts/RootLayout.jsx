import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';
// import ScrollToTop from '../Components/ScrollToTop';

const RootLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="space-y-9">
        <Navbar></Navbar>
      </header>
      <main className="max-w-screen mx-auto w-full flex-1">
        <Outlet></Outlet>
        {/* <ScrollToTop></ScrollToTop> */}
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default RootLayout;
