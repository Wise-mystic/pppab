import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { ArrowRight, Star, Users, Award, Clock, CheckCircle, Printer, Shirt, FileText, CreditCard } from 'lucide-react';

const HomePage = () => {
  const whatsappUrlQuote = "https://wa.me/233248331650?text=Hello!%20I'd%20like%20to%20get%20a%20quote.";

  const services = [
    {
      title: "High-Quality Printing",
      description: "Crisp, vibrant prints for flyers, brochures, and corporate documents.",
      icon: Printer
    },
    {
      title: "T-shirt & Fabric Printing",
      description: "Custom apparel with durable designs that make a bold statement.",
      icon: Shirt
    },
    {
      title: "Banners & Posters",
      description: "Large format prints that capture attention for events and promotions.",
      icon: FileText
    },
    {
      title: "Business Cards",
      description: "Premium cards that leave a lasting, professional impression.",
      icon: CreditCard
    }
  ];

  const stats = [
    { number: "500+", label: "Happy Clients", icon: Users },
    { number: "1k+", label: "Projects Completed", icon: Award },
    { number: "5+", label: "Years Experience", icon: Star },
    { number: "24/7", label: "Customer Support", icon: Clock }
  ];

  const whyChooseUs = [
    "Uncompromising print quality and premium materials.",
    "Efficient, fast delivery to meet your deadlines.",
    "Innovative and creative designs tailored to your brand.",
    "Dedicated support ensuring your complete satisfaction."
  ];

  return (
    <>
      <Helmet>
        <title>Permanent Printing Press - Your Partner in Quality Printing</title>
        <meta name="description" content="Professional printing services in Ghana. High-quality printing, T-shirt & fabric printing, flyers, business cards, and more. Fast delivery and creative designs." />
      </Helmet>

      <div>
        <section className="relative min-h-screen flex items-center hero-pattern overflow-hidden pt-24">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-8 z-10"
              >
                <div className="space-y-6">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tighter"
                  >
                    <span className="text-primary-blue block">Your Partner in</span>
                    <span className="text-primary-orange block">Quality Printing</span>
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="text-lg md:text-xl text-gray-600 max-w-lg"
                  >
                    From business cards to large format banners, we deliver exceptional printing services with unmatched quality and reliability.
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                  className="flex flex-col sm:flex-row items-start gap-4"
                >
                  <a
                    href={whatsappUrlQuote}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-button flex items-center justify-center gap-2"
                  >
                    <span>Get a Quote Today</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>
                  <Link
                    to="/portfolio"
                    className="cta-button cta-button-outline"
                  >
                    View Our Work
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
                className="relative hidden lg:block"
              >
                <div className="relative aspect-[4/3] animate-float">
                  <img 
                    className="absolute top-0 left-0 w-full h-full object-cover rounded-2xl shadow-2xl" 
                    alt="A stack of freshly printed, high-quality business cards"
                   src="https://images.unsplash.com/photo-1623305463957-df17547327cb" />
                </div>
                 <div className="absolute -bottom-8 -left-8 w-2/3 aspect-square bg-gradient-orange-blue rounded-2xl opacity-20 animate-pulse-slow"></div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-primary-blue/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto bg-gradient-orange-blue rounded-full flex items-center justify-center mb-4 shadow-lg">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-primary-blue">{stat.number}</div>
                  <div className="text-gray-600 font-medium tracking-wide">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="text-center space-y-4 mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-extrabold">Our Core Services</h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                We offer a comprehensive range of printing solutions to meet all your business and personal needs.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="service-card bg-white p-8 rounded-2xl text-center space-y-5"
                >
                  <div className="w-16 h-16 mx-auto bg-primary-orange/10 rounded-full flex items-center justify-center">
                    <service.icon className="w-8 h-8 text-primary-orange" />
                  </div>
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <Link to="/services" className="cta-button">
                View All Services
              </Link>
            </motion.div>
          </div>
        </section>

        <section className="section-padding bg-primary-blue/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-extrabold">Why Choose Us?</h2>
                  <p className="text-lg md:text-xl text-gray-600">
                    We're committed to delivering excellence in every project, ensuring your complete satisfaction.
                  </p>
                </div>

                <div className="space-y-5">
                  {whyChooseUs.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-4"
                    >
                      <div className="flex-shrink-0 w-6 h-6 bg-primary-orange rounded-full flex items-center justify-center mt-1">
                          <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-lg text-gray-700">{item}</span>
                    </motion.div>
                  ))}
                </div>
                 <div className="pt-4">
                    <Link to="/about" className="cta-button">
                      Learn More About Us
                    </Link>
                 </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
                viewport={{ once: true }}
                className="relative"
              >
                <img 
                  className="w-full h-auto rounded-2xl shadow-2xl" 
                  alt="A printing press machine in operation, showing quality control"
                 src="https://images.unsplash.com/photo-1503694978374-8a2fa686963a" />
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section-padding gradient-orange-blue">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-extrabold text-white">Ready to Start Your Project?</h2>
              <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
                Let's bring your ideas to life with our professional printing services. 
                Contact us today for a free quote!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <a
                  href={whatsappUrlQuote}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-primary-blue px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105"
                >
                  Request a Free Quote
                </a>
                <Link
                  to="/contact"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-primary-blue transition-all duration-300 transform hover:scale-105"
                >
                  Partner with Us
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;