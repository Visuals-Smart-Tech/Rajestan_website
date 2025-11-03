import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-accent text-accent-foreground pt-16 pb-8 overflow-hidden">
      {/* Decorative Wave */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-12 fill-background">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-heading font-bold text-primary mb-4">Royal Rasoi</h3>
            <p className="text-accent-foreground/80 mb-4">
              Experience the royal flavors of Rajasthan with modern elegance. Where tradition meets innovation.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="#"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="#"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="#"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-heading font-semibold text-primary mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Menu', 'Specials', 'Our Story', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Opening Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-heading font-semibold text-primary mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-accent-foreground/80">
              <li>Monday - Friday</li>
              <li className="text-primary font-medium">11:00 AM - 10:00 PM</li>
              <li className="mt-3">Saturday - Sunday</li>
              <li className="text-primary font-medium">10:00 AM - 11:00 PM</li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-lg font-heading font-semibold text-primary mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-accent-foreground/80">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>123 Palace Road, Pink City, Jaipur, Rajasthan 302001</span>
              </li>
              <li className="flex items-center space-x-3 text-accent-foreground/80">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3 text-accent-foreground/80">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <span>hello@royalrasoi.com</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary/20 pt-6 text-center text-accent-foreground/60">
          <p>&copy; {new Date().getFullYear()} Royal Rasoi. All rights reserved. Crafted with tradition.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
