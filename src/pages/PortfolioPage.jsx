
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Filter } from 'lucide-react';

const PortfolioPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'T-shirts', 'Flyers', 'Business Cards', 'Events', 'Banners', 'Books'];

  const portfolioItems = [
    {
      id: 1,
      title: "Corporate Business Cards",
      category: "Business Cards",
      description: "Premium business cards with embossed logo and matte finish",
      image: "Professional business cards with elegant design, embossed logos, and premium matte finish"
    },
    {
      id: 2,
      title: "Custom T-shirt Design",
      category: "T-shirts",
      description: "Vibrant custom t-shirt printing for local sports team",
      image: "Colorful custom printed t-shirts with sports team logos and vibrant designs"
    },
    {
      id: 3,
      title: "Event Promotional Flyers",
      category: "Flyers",
      description: "Eye-catching flyers for music festival promotion",
      image: "Vibrant promotional flyers for music festival with bold colors and attractive design"
    },
    {
      id: 4,
      title: "Wedding Program Booklets",
      category: "Events",
      description: "Elegant wedding programs with gold foil accents",
      image: "Beautiful wedding program booklets with elegant design and gold foil accents"
    },
    {
      id: 5,
      title: "Large Format Banner",
      category: "Banners",
      description: "Weather-resistant outdoor banner for grand opening",
      image: "Large outdoor banner for grand opening with weather-resistant materials and bold graphics"
    },
    {
      id: 6,
      title: "Company Annual Report",
      category: "Books",
      description: "Professional bound annual report with perfect binding",
      image: "Professional company annual report with perfect binding and high-quality printing"
    },
    {
      id: 7,
      title: "Restaurant Menu Cards",
      category: "Business Cards",
      description: "Laminated menu cards with food photography",
      image: "Laminated restaurant menu cards featuring appetizing food photography"
    },
    {
      id: 8,
      title: "School Uniform T-shirts",
      category: "T-shirts",
      description: "Bulk order of school uniform t-shirts with school logo",
      image: "School uniform t-shirts with embroidered school logos in bulk quantity"
    },
    {
      id: 9,
      title: "Real Estate Flyers",
      category: "Flyers",
      description: "Professional property listing flyers with high-quality images",
      image: "Professional real estate flyers showcasing property listings with high-quality images"
    },
    {
      id: 10,
      title: "Conference Banners",
      category: "Banners",
      description: "Roll-up banners for business conference",
      image: "Professional roll-up banners for business conference with corporate branding"
    },
    {
      id: 11,
      title: "Birthday Party Invitations",
      category: "Events",
      description: "Custom birthday invitations with cartoon characters",
      image: "Colorful birthday party invitations featuring fun cartoon characters and festive design"
    },
    {
      id: 12,
      title: "Cookbook Publication",
      category: "Books",
      description: "Full-color cookbook with spiral binding",
      image: "Full-color cookbook with spiral binding featuring delicious food photography"
    }
  ];

  const filteredItems = activeFilter === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <>
      <Helmet>
        <title>Portfolio - Permanent Printing Press</title>
        <meta name="description" content="Explore our portfolio of completed printing projects including business cards, t-shirts, flyers, banners, books, and event materials. See the quality of our work." />
        <meta property="og:title" content="Portfolio - Permanent Printing Press" />
        <meta property="og:description" content="Explore our portfolio of completed printing projects including business cards, t-shirts, flyers, banners, books, and event materials. See the quality of our work." />
      </Helmet>

      <div className="pt-32">
        {/* Hero Section */}
        <section className="section-padding hero-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h1 className="text-5xl font-bold text-primary-blue">Our Portfolio</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover the quality and creativity of our work through our portfolio of completed projects. 
                Each piece represents our commitment to excellence and attention to detail.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <div className="flex items-center space-x-2 mb-4">
                <Filter className="w-5 h-5 text-primary-blue" />
                <span className="font-semibold text-primary-blue">Filter by category:</span>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveFilter(category)}
                    className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                      activeFilter === category
                        ? 'bg-primary-orange text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-primary-blue hover:text-white border border-gray-300'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="portfolio-item bg-white rounded-2xl shadow-lg overflow-hidden group"
                  >
                    <div className="relative h-64">
                      <img  
                        className="w-full h-full object-cover" 
                        alt={item.title}
                       src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                      <div className="portfolio-overlay">
                        <div className="text-center space-y-2">
                          <h3 className="text-xl font-bold">{item.title}</h3>
                          <p className="text-sm opacity-90">{item.category}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-primary-blue">{item.title}</h3>
                        <span className="inline-block px-3 py-1 bg-primary-orange/10 text-primary-orange text-sm font-medium rounded-full">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {filteredItems.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <p className="text-xl text-gray-600">No projects found in this category.</p>
              </motion.div>
            )}
          </div>
        </section>

        {/* Stats Section */}
        <section className="section-padding bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center space-y-4 mb-16"
            >
              <h2 className="text-4xl font-bold text-primary-blue">Our Achievements</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Numbers that speak to our commitment to quality and customer satisfaction.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { number: "500+", label: "Projects Completed" },
                { number: "200+", label: "Happy Clients" },
                { number: "50+", label: "Business Partners" },
                { number: "99%", label: "Satisfaction Rate" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center space-y-4"
                >
                  <div className="text-4xl font-bold text-primary-orange">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding gradient-orange-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl font-bold text-white">Ready to Create Your Next Project?</h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                Let's work together to bring your vision to life. Contact us today to discuss your printing needs!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="bg-white text-primary-blue px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300"
                >
                  Start Your Project
                </a>
                <a
                  href="/services"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-primary-blue transition-all duration-300"
                >
                  View Our Services
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default PortfolioPage;
