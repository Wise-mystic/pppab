import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Printer, Shirt, FileText, CreditCard, Book, Heart, ArrowRight } from 'lucide-react';

const ServicesPage = () => {
  const whatsappUrlQuote = "https://wa.me/233248331650?text=Hello!%20I'd%20like%20to%20get%20a%20quote.";

  const getOrderUrl = (serviceTitle) => {
    const text = `Hello! I'd like to order the following service: ${serviceTitle}.`;
    return `https://wa.me/233248331650?text=${encodeURIComponent(text)}`;
  };

  const services = [
    {
      icon: Printer,
      title: "High-Quality Printing Services",
      description: "Professional printing with premium materials, vibrant colors, and crisp details. Perfect for all your business and personal printing needs.",
      features: [
        "Digital & Offset Printing",
        "Color & Black/White Options",
        "Various Paper Types & Sizes",
        "High-Resolution Output",
        "Fast Turnaround Times"
      ],
      image: "Professional printing equipment producing high-quality colorful documents and materials"
    },
    {
      icon: Shirt,
      title: "T-shirt & Fabric Printing",
      description: "Custom apparel printing with durable, long-lasting designs. From single pieces to bulk orders, we've got you covered.",
      features: [
        "Screen Printing",
        "Heat Transfer Vinyl",
        "Direct-to-Garment Printing",
        "Custom Designs & Logos",
        "Bulk Order Discounts"
      ],
      image: "Colorful custom printed t-shirts and fabric materials with various designs and logos"
    },
    {
      icon: FileText,
      title: "Flyers, Posters & Banners",
      description: "Eye-catching marketing materials that grab attention and effectively promote your business or event.",
      features: [
        "Custom Sizes Available",
        "Indoor & Outdoor Materials",
        "Weather-Resistant Options",
        "Creative Design Support",
        "Large Format Printing"
      ],
      image: "Vibrant promotional flyers, posters, and large banners for marketing and advertising"
    },
    {
      icon: CreditCard,
      title: "Business Cards & Souvenirs",
      description: "Professional business cards and custom souvenirs that make lasting impressions and memorable gifts.",
      features: [
        "Premium Card Stock",
        "Matte & Glossy Finishes",
        "Custom Shapes & Sizes",
        "Embossing & Foil Options",
        "Quick Delivery"
      ],
      image: "Elegant business cards and custom souvenirs with professional designs and finishes"
    },
    {
      icon: Book,
      title: "Books, Magazines & Documents",
      description: "Complete publishing services for books, magazines, reports, and other bound documents with professional binding.",
      features: [
        "Perfect Binding",
        "Saddle Stitching",
        "Spiral Binding",
        "Hardcover Options",
        "ISBN Registration Support"
      ],
      image: "Professional books, magazines, and bound documents with quality binding and printing"
    },
    {
      icon: Heart,
      title: "Wedding & Event Programs",
      description: "Beautiful, personalized programs and materials for your special occasions, designed to match your unique style.",
      features: [
        "Custom Designs",
        "Premium Paper Options",
        "Foil Stamping Available",
        "Various Folding Styles",
        "Rush Orders Accepted"
      ],
      image: "Elegant wedding programs and event materials with beautiful designs and premium finishes"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Our Services - Permanent Printing Press</title>
        <meta name="description" content="Explore our comprehensive printing services: high-quality printing, T-shirt & fabric printing, flyers, business cards, books, magazines, and wedding programs. Professional quality guaranteed." />
        <meta property="og:title" content="Our Services - Permanent Printing Press" />
        <meta property="og:description" content="Explore our comprehensive printing services: high-quality printing, T-shirt & fabric printing, flyers, business cards, books, magazines, and wedding programs. Professional quality guaranteed." />
      </Helmet>

      <div>
        {/* Hero Section */}
        <section className="section-padding hero-pattern pt-36">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h1 className="text-5xl font-bold text-primary-blue">Our Services</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive printing solutions tailored to meet all your business and personal needs. 
                From concept to completion, we deliver excellence in every project.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-20">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                  }`}
                >
                  <div className={`space-y-8 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-orange-blue rounded-full flex items-center justify-center">
                          <service.icon className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-3xl font-bold text-primary-blue">{service.title}</h2>
                      </div>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-xl font-semibold text-primary-blue">What We Offer:</h3>
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-primary-orange rounded-full"></div>
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={getOrderUrl(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-button flex items-center space-x-2"
                    >
                      <span>Order Now</span>
                      <ArrowRight className="w-5 h-5" />
                    </a>
                  </div>

                  <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                    <img   
                      className="w-full h-auto rounded-2xl shadow-2xl" 
                      alt={`${service.title} showcase`} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-orange rounded-full opacity-20 animate-pulse-slow"></div>
                    <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-blue rounded-full opacity-20 animate-pulse-slow"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="section-padding bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center space-y-4 mb-16"
            >
              <h2 className="text-4xl font-bold text-primary-blue">Our Process</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Simple, efficient, and transparent. Here's how we bring your printing projects to life.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Consultation",
                  description: "We discuss your needs and provide expert recommendations."
                },
                {
                  step: "02",
                  title: "Design & Quote",
                  description: "Our team creates designs and provides detailed pricing."
                },
                {
                  step: "03",
                  title: "Production",
                  description: "We use state-of-the-art equipment for perfect results."
                },
                {
                  step: "04",
                  title: "Delivery",
                  description: "Quality check and timely delivery of your finished products."
                }
              ].map((process, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center space-y-4"
                >
                  <div className="w-20 h-20 mx-auto bg-gradient-orange-blue rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{process.step}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-primary-blue">{process.title}</h3>
                  <p className="text-gray-600">{process.description}</p>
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
              <h2 className="text-4xl font-bold text-white">Ready to Get Started?</h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                Let's discuss your printing needs and create something amazing together. 
                Contact us today for a personalized quote!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={whatsappUrlQuote}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-primary-blue px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300"
                >
                  Request a Free Quote
                </a>
                <Link
                  to="/portfolio"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-primary-blue transition-all duration-300"
                >
                  View Our Work
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ServicesPage;