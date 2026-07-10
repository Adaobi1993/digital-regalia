import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Queen <span className="text-accent">Digital</span> Hub</h3>
            <p className="text-blue-100 text-sm mb-4">
              Your premium destination for high-quality digital products. Empowering professionals and businesses with ready-to-use digital assets.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-accent transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-accent transition-colors"><Instagram className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-accent">Quick Links</h4>
            <ul className="space-y-2 text-sm text-blue-100">
              <li><Link to="/shop" className="hover:text-white transition-colors">Browse Shop</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Our Blog</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-accent">Categories</h4>
            <ul className="space-y-2 text-sm text-blue-100">
              <li><Link to="/shop?category=CV Templates" className="hover:text-white transition-colors">CV Templates</Link></li>
              <li><Link to="/shop?category=Business E-books" className="hover:text-white transition-colors">Business E-books</Link></li>
              <li><Link to="/shop?category=Interview Guides" className="hover:text-white transition-colors">Interview Guides</Link></li>
              <li><Link to="/shop?category=Training Courses" className="hover:text-white transition-colors">Training Courses</Link></li>
              <li><Link to="/shop?category=Planners" className="hover:text-white transition-colors">Digital Planners</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-accent">Contact Info</h4>
            <ul className="space-y-4 text-sm text-blue-100">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-accent shrink-0" />
                <span>Lagos, Nigeria</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <span>+234 800 000 0000</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <span>support@queendigitalhub.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-blue-200">
          <p>&copy; {new Date().getFullYear()} Queen Digital Hub. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
