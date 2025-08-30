import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle, Clock } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const Footer = () => {
  const handleSocialClick = (platform) => {
    toast({
      title: "🚧 Social Media",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const footerLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' }
  ];

  const footerServices = [
    "High-quality printing",
    "T-shirt & fabric printing",
    "Flyers & banners",
    "Business cards",
    "Wedding programs",
    "Books & magazines"
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              
              <div className="leading-tight">
                <span className="text-xl font-bold text-primary-orange">Permanent</span>
                <br />
                <span className="text-sm text-gray-200 tracking-wider">Printing Press</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted partner in quality printing services. We deliver excellence in every print, 
              from business cards to large format banners.
            </p>
            <div className="flex space-x-3">
              {[Facebook, Instagram, MessageCircle].map((Icon, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleSocialClick('Social')}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-orange transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-primary-orange uppercase tracking-wider">Quick Links</h3>
            <nav className="flex flex-col space-y-3">
              {footerLinks.map(link => (
                <Link key={link.name} to={link.path} className="text-gray-300 hover:text-primary-orange hover:pl-2 transition-all duration-300 text-sm">
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-primary-orange uppercase tracking-wider">Our Services</h3>
            <div className="flex flex-col space-y-3">
              {footerServices.map(service => (
                <span key={service} className="text-gray-300 text-sm">{service}</span>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-primary-orange uppercase tracking-wider">Contact Info</h3>
            <div className="space-y-4">
              <a href="tel:+233248331650" className="flex items-start space-x-3 group">
                <Phone className="w-5 h-5 text-primary-orange mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm group-hover:text-white transition-colors">+233 248 331 650</span>
              </a>
              <a href="mailto:associatebusiness.permanentpres@gmail.com" className="flex items-start space-x-3 group">
                <Mail className="w-5 h-5 text-primary-orange mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm break-all group-hover:text-white transition-colors">
                  associatebusiness.permanentpres@gmail.com
                </span>
              </a>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-orange mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  Ashognman Estate - Jehovah Shammah
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-primary-orange mt-1 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>Mon - Fri: 8:00 AM - 6:00 PM</p>
                  <p>Sat: 9:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Permanent Printing Press. All Rights Reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <span className="text-gray-400 hover:text-white cursor-pointer transition-colors">
                Privacy Policy
              </span>
              <span className="text-gray-400 hover:text-white cursor-pointer transition-colors">
                Terms of Service
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;