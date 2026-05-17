import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-20 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-lg">
              G
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Genuity<span className="text-blue-600">Web</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed mb-8">
            Expert engineering for the modern enterprise. We build scalable, purpose-driven tech solutions that drive growth and efficiency.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-600 transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="hover:text-blue-600 transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="hover:text-blue-600 transition-colors"><Github className="w-5 h-5" /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Services</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/services" className="hover:text-blue-600 transition-colors">Custom Web Development</Link></li>
            <li><Link to="/services" className="hover:text-blue-600 transition-colors">Mobile App Design</Link></li>
            <li><Link to="/services" className="hover:text-blue-600 transition-colors">IT Strategy & Consulting</Link></li>
            <li><Link to="/services" className="hover:text-blue-600 transition-colors">Cybersecurity Monitoring</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Company</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/about" className="hover:text-blue-600 transition-colors">Our Story</Link></li>
            <li><Link to="/case-studies" className="hover:text-blue-600 transition-colors">Success Stories</Link></li>
            <li><Link to="/about" className="hover:text-blue-600 transition-colors">Meet the Team</Link></li>
            <li><Link to="/contact" className="hover:text-blue-600 transition-colors">Contact Support</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Get in Touch</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-blue-600" />
              <span>hello@genuityweb.com</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-blue-600" />
              <span>+92 333 2344157</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-blue-600 mt-1" />
              <span>Business Bay, Main Boulevard,<br />Karachi, Sindh, Pakistan</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 mt-20 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-widest uppercase font-semibold">
        <p>© 2025 GenuityWeb. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}
