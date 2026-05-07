import { Link } from 'react-router-dom';
import { BookOpenText, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-950 text-slate-300 py-12 px-4 sm:px-6 lg:px-8 mt-auto rounded-t-3xl border-t border-brand-800/50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="bg-white p-1 rounded-lg overflow-hidden">
              <img src="/logo.jpeg" alt="PE Solutions Logo" className="w-8 h-8 object-contain" />
            </div>
            <span className="font-heading font-bold text-xl text-white">PE Solutions</span>
          </Link>
          <p className="text-brand-200/70 max-w-sm mb-6 leading-relaxed">
            Empowering individuals to earn from home with simple, structured, and rewarding reading and writing projects.
          </p>
          <div className="flex gap-4 text-brand-400">
            {/* Social or extra links could go here if needed, for now contact icons */}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-3 font-medium text-sm">
            <li><Link to="/" className="hover:text-brand-400 transition-colors">Home</Link></li>
            <li><Link to="/projects" className="hover:text-brand-400 transition-colors">Types of Projects</Link></li>
            <li><Link to="/rules" className="hover:text-brand-400 transition-colors">Rules & Guidelines</Link></li>
            <li><Link to="/apply" className="hover:text-brand-400 transition-colors">Apply Now</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="text-brand-500 shrink-0 mt-0.5" size={18} />
              <span>www.pesolutions.co.in</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-brand-500 shrink-0" size={18} />
              <span>mindsolutionworklimited2711@gmail.com</span>
            </li>
             <li className="flex items-center gap-3">
      <Phone className="text-brand-500 shrink-0" size={18} />
      <span> 9458675006</span>
    </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-brand-800/50 text-sm text-brand-200/50 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} PE Solutions. All rights reserved.</p>
        <p>A stable source of income for you.</p>
      </div>
    </footer>
  );
};

export default Footer;
