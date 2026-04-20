import { Link } from "react-router-dom";
import { MapPin, Mail, Phone } from "lucide-react";

// Custom SVG components matching Lucide's style (Lucide removed brand icons)
const TwitterIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const GithubIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 px-6 border-t border-slate-800 mt-auto relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand Section */}
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-4 group inline-flex">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-lg flex items-center justify-center font-bold text-lg shadow-md group-hover:shadow-lg transition-all">
              A
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              Akz IT
            </span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
            Empowering startups, businesses, and students with modern, scalable, and stunning digital solutions. We turn your ideas into reality.
          </p>
          {/* Social Links */}
          <div className="flex gap-3">
            <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all">
              <TwitterIcon className="w-5 h-5" />
            </a>
            <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all">
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a href="#" aria-label="GitHub" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-gray-400 hover:bg-gray-700 hover:text-white transition-all">
              <GithubIcon className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-gray-200">Quick Links</h3>
          <ul className="space-y-3">
            <li><Link to="/about" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">About Us</Link></li>
            <li><Link to="/services" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Our Services</Link></li>
            <li><Link to="/courses" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Courses & Internships</Link></li>
            <li><Link to="/contact" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-gray-200">Contact Us</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-blue-400" /> 123 Tech Street, Dev City</li>
            <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-blue-400" /> hello@akzit.com</li>
            <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-blue-400" /> +1 (555) 123-4567</li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© {new Date().getFullYear()} Akz IT Solutions. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}