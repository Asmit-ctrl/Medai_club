import { Mail, Instagram, Github, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Follow Us on Instagram Section */}
        <div className="mb-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-3 text-gray-900 dark:text-white">
            Follow <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Us</span>
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            Stay connected with Medi AI! Follow us on Instagram for the latest updates, events, and AI healthcare innovations.
          </p>
          <a 
            href="https://www.instagram.com/mediai_club.bu?igsh=ajFuZnJ3eXJ6Z2hv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-700 hover:via-purple-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Instagram className="w-6 h-6" />
            <span className="text-lg">Follow us on Instagram</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center shadow-lg">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Medi AI
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
              A student-driven club at Bennett University pioneering the future of AI in healthcare. 
              Where technology meets empathy.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4 text-gray-900 dark:text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/team" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                  Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-4 text-gray-900 dark:text-white">Contact</h3>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a 
                  href="mailto:medi.ai@bennett.edu.in" 
                  className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors break-all"
                >
                  medi.ai@bennett.edu.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Icons & Copyright */}
        <div className="pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 dark:text-gray-400 text-center md:text-left">
            © 2026 Medi AI. All rights reserved.
          </p>
          
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/mediai_club.bu?igsh=ajFuZnJ3eXJ6Z2hv"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 hover:text-white transition-all duration-300 group"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-600 hover:text-white transition-all duration-300 group"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors" />
            </a>
          </div>
        </div>

        {/* Made with Love */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-500 flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" /> by the Medi AI Team
          </p>
        </div>
      </div>
    </footer>
  );
}
