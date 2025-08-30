import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const whatsappUrlChat = "https://wa.me/233248331650?text=Hello!%20I'm%20contacting%20you%20from%20your%20website.";
  const whatsappUrlQuote = "https://wa.me/233248331650?text=Hello!%20I'd%20like%20to%20get%20a%20quote.";

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "🚧 Contact Form",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: "+233 248 331 650",
      description: "Call us for immediate assistance"
    },
    {
      icon: Mail,
      title: "Email",
      details: "associatebusiness.permanentpres@gmail.com",
      description: "Send us your inquiries anytime"
    },
    {
      icon: MapPin,
      title: "Location",
      details: "Ashognman Estate - Jehovah Shammah",
      description: "Visit our printing facility"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM",
      description: "We're here when you need us"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us - Permanent Printing Press</title>
        <meta name="description" content="Get in touch with Permanent Printing Press. Contact us for quotes, inquiries, or to discuss your printing needs. Phone: +233 248 331 650, Email: associatebusiness.permanentpres@gmail.com" />
        <meta property="og:title" content="Contact Us - Permanent Printing Press" />
        <meta property="og:description" content="Get in touch with Permanent Printing Press. Contact us for quotes, inquiries, or to discuss your printing needs. Phone: +233 248 331 650, Email: associatebusiness.permanentpres@gmail.com" />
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
              <h1 className="text-5xl font-bold text-primary-blue">Contact Us</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Ready to start your printing project? Get in touch with us today! We're here to help 
                bring your ideas to life with our professional printing services.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="section-padding bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-2xl shadow-lg text-center space-y-6 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="w-16 h-16 mx-auto bg-gradient-orange-blue rounded-full flex items-center justify-center">
                    <info.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-primary-blue">{info.title}</h3>
                    <p className="text-gray-800 font-medium">{info.details}</p>
                    <p className="text-gray-600 text-sm">{info.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold text-primary-blue">Send Us a Message</h2>
                  <p className="text-lg text-gray-600">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-orange focus:border-transparent transition-all duration-300"
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-orange focus:border-transparent transition-all duration-300"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-orange focus:border-transparent transition-all duration-300"
                      placeholder="+233 XXX XXX XXX"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-orange focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Tell us about your printing needs..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full cta-button flex items-center justify-center space-x-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </button>
                </form>
              </motion.div>

              {/* Map & Additional Info */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold text-primary-blue">Visit Our Location</h2>
                  <p className="text-lg text-gray-600">
                    Come visit our printing facility to see our equipment and discuss your projects in person.
                  </p>
                </div>

                {/* Map Placeholder */}
                <div className="bg-gray-200 rounded-2xl h-64 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <MapPin className="w-12 h-12 text-primary-blue mx-auto" />
                    <div>
                      <p className="font-semibold text-primary-blue">Interactive Map</p>
                      <p className="text-gray-600">Ashognman Estate - Jehovah Shammah</p>
                    </div>
                  </div>
                </div>

                {/* Quick Contact Options */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-primary-blue">Quick Contact</h3>
                  <div className="space-y-4">
                    <a
                      href="tel:+233248331650"
                      className="flex items-center space-x-4 p-4 bg-primary-blue/5 rounded-lg hover:bg-primary-blue/10 transition-colors duration-300"
                    >
                      <Phone className="w-6 h-6 text-primary-blue" />
                      <div>
                        <p className="font-semibold text-primary-blue">Call Now</p>
                        <p className="text-gray-600">+233 248 331 650</p>
                      </div>
                    </a>
                    <a
                      href="mailto:associatebusiness.permanentpres@gmail.com"
                      className="flex items-center space-x-4 p-4 bg-primary-orange/5 rounded-lg hover:bg-primary-orange/10 transition-colors duration-300"
                    >
                      <Mail className="w-6 h-6 text-primary-orange" />
                      <div>
                        <p className="font-semibold text-primary-orange">Email Us</p>
                        <p className="text-gray-600 text-sm break-all">associatebusiness.permanentpres@gmail.com</p>
                      </div>
                    </a>
                    <a
                      href={whatsappUrlChat}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors duration-300 w-full"
                    >
                      <MessageCircle className="w-6 h-6 text-green-600" />
                      <div>
                        <p className="font-semibold text-green-600">WhatsApp</p>
                        <p className="text-gray-600">Chat with us instantly</p>
                      </div>
                    </a>
                  </div>
                </div>
              </motion.div>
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
              <h2 className="text-4xl font-bold text-white">Let's Create Something Amazing Together!</h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                Whether it's a small business card order or a large-scale printing project, 
                we're here to help you succeed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/services"
                  className="bg-white text-primary-blue px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300"
                >
                  Explore Our Services
                </Link>
                <Link
                  to="/portfolio"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-primary-blue transition-all duration-300"
                >
                  View Our Portfolio
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ContactPage;