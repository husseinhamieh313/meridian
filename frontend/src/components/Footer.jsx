import { Link } from "react-router-dom";
import { Compass, Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react";
import brand from "../config/brand";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Compass className="w-6 h-6 text-amber-500" />
              <span className="font-serif text-white text-xl">{brand.shortName}</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {brand.tagline}
            </p>
            <div className="flex items-center gap-3 mt-5">
              {brand.social.facebook && (
                <a href={brand.social.facebook} target="_blank" rel="noopener noreferrer">
                  <Facebook className="w-4 h-4 text-slate-400 hover:text-white cursor-pointer transition-colors" />
                </a>
              )}
              {brand.social.instagram && (
                <a href={brand.social.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-4 h-4 text-slate-400 hover:text-white cursor-pointer transition-colors" />
                </a>
              )}
              {brand.social.twitter && (
                <a href={brand.social.twitter} target="_blank" rel="noopener noreferrer">
                  <Twitter className="w-4 h-4 text-slate-400 hover:text-white cursor-pointer transition-colors" />
                </a>
              )}
            </div>
          </div>

          <div>
            <div className="text-white text-sm font-semibold mb-4 uppercase tracking-wide">Company</div>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About us</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Journal</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-white text-sm font-semibold mb-4 uppercase tracking-wide">Explore</div>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/destinations" className="hover:text-white transition-colors">Destinations</Link></li>
              <li><Link to="/tours" className="hover:text-white transition-colors">Tour packages</Link></li>
              <li><Link to="/wishlist" className="hover:text-white transition-colors">Wishlist</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-white text-sm font-semibold mb-4 uppercase tracking-wide">Support</div>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5" /> {brand.supportEmail}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5" /> {brand.supportPhone}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <Link to="/refund-policy" className="hover:text-slate-300 transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}