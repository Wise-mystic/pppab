import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ServicesPage from '@/pages/ServicesPage';
import PortfolioPage from '@/pages/PortfolioPage';
import ContactPage from '@/pages/ContactPage';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Helmet>
          <title>Permanent Printing Press - Your Partner in Quality Printing</title>
          <meta name="description" content="Professional printing services in Ghana. High-quality printing, T-shirt & fabric printing, flyers, business cards, and more. Fast delivery and creative designs." />
          <meta property="og:title" content="Permanent Printing Press - Your Partner in Quality Printing" />
          <meta property="og:description" content="Professional printing services in Ghana. High-quality printing, T-shirt & fabric printing, flyers, business cards, and more. Fast delivery and creative designs." />
          <meta property="og:type" content="website" />
          <meta name="keywords" content="printing services, Ghana printing, T-shirt printing, business cards, flyers, banners, wedding programs" />
        </Helmet>
        
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;