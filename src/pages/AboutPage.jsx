
import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Award, Users, Target, Heart, CheckCircle, Star } from 'lucide-react';

const AboutPage = () => {
  const values = [
    {
      icon: Award,
      title: "Quality Excellence",
      description: "We never compromise on quality, using only the finest materials and latest printing technology."
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Your satisfaction is our priority. We work closely with you to exceed your expectations."
    },
    {
      icon: Target,
      title: "Precision & Accuracy",
      description: "Every detail matters. We ensure precise color matching and flawless finishing."
    },
    {
      icon: Heart,
      title: "Passion for Print",
      description: "We love what we do, and it shows in every project we complete."
    }
  ];

  const achievements = [
    "Over 500 satisfied customers across Ghana",
    "5+ years of consistent quality service",
    "State-of-the-art printing equipment",
    "Eco-friendly printing solutions",
    "24/7 customer support availability",
    "Fast turnaround times guaranteed"
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Permanent Printing Press</title>
        <meta name="description" content="Learn about Permanent Printing Press - your trusted partner in quality printing services. Discover our commitment to excellence, reliability, and customer satisfaction." />
        <meta property="og:title" content="About Us - Permanent Printing Press" />
        <meta property="og:description" content="Learn about Permanent Printing Press - your trusted partner in quality printing services. Discover our commitment to excellence, reliability, and customer satisfaction." />
      </Helmet>

      <div className="pt-32">
        {/* Hero Section */}
        <section className="section-padding hero-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <h1 className="text-5xl font-bold text-primary-blue">About Permanent Printing Press</h1>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    We are your trusted partner in delivering exceptional printing services that bring your 
                    ideas to life with precision, quality, and creativity.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Founded with a passion for excellence, Permanent Printing Press has been serving 
                    businesses and individuals across Ghana with top-quality printing solutions. Our 
                    commitment to innovation, reliability, and customer satisfaction has made us a 
                    leading name in the printing industry.
                  </p>
                  
                  <p className="text-lg text-gray-700 leading-relaxed">
                    From small business cards to large-scale banners, we handle every project with 
                    the same level of dedication and attention to detail. Our state-of-the-art 
                    equipment and experienced team ensure that your vision becomes reality.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <img  
                  className="w-full h-auto rounded-2xl shadow-2xl" 
                  alt="Permanent Printing Press team at work"
                 src="https://images.unsplash.com/photo-1676474506722-4bf98059b74a" />
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-orange rounded-full opacity-20 animate-pulse-slow"></div>
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary-blue rounded-full opacity-20 animate-pulse-slow"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="section-padding bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-lg space-y-6"
              >
                <div className="w-16 h-16 bg-gradient-orange-blue rounded-full flex items-center justify-center">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-primary-blue">Our Mission</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To provide exceptional printing services that exceed our customers' expectations 
                  through innovative solutions, superior quality, and unmatched customer service. 
                  We strive to be the preferred printing partner for businesses and individuals 
                  seeking reliability and excellence.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-lg space-y-6"
              >
                <div className="w-16 h-16 bg-gradient-blue-orange rounded-full flex items-center justify-center">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-primary-blue">Our Vision</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To become the leading printing company in Ghana, recognized for our commitment 
                  to quality, innovation, and customer satisfaction. We envision a future where 
                  every print project we undertake contributes to our clients' success and 
                  strengthens our community.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center space-y-4 mb-16"
            >
              <h2 className="text-4xl font-bold text-primary-blue">Our Core Values</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                These values guide everything we do and shape our commitment to excellence.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center space-y-6 p-6"
                >
                  <div className="w-16 h-16 mx-auto bg-gradient-orange-blue rounded-full flex items-center justify-center">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary-blue">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section-padding bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <h2 className="text-4xl font-bold text-primary-blue">Why Choose Permanent Printing Press?</h2>
                  <p className="text-xl text-gray-600">
                    Our commitment to excellence and customer satisfaction sets us apart in the printing industry.
                  </p>
                </div>

                <div className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-4"
                    >
                      <CheckCircle className="w-6 h-6 text-primary-orange flex-shrink-0" />
                      <span className="text-lg text-gray-700">{achievement}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img  
                  className="w-full h-auto rounded-2xl shadow-2xl" 
                  alt="Modern printing equipment and quality materials"
                 src="https://images.unsplash.com/photo-1693478921503-4291ea819baa" />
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
              <h2 className="text-4xl font-bold text-white">Ready to Experience the Difference?</h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                Join hundreds of satisfied customers who trust Permanent Printing Press for their printing needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="bg-white text-primary-blue px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300"
                >
                  Get Started Today
                </a>
                <a
                  href="/services"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-primary-blue transition-all duration-300"
                >
                  Explore Our Services
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AboutPage;
