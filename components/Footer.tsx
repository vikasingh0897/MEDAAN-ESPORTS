import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS } from '../constants';

const Footer: React.FC = () => {
  const getSocialIcon = (platformKey: string) => {
    // Check if the key contains the platform name
    if (platformKey.toLowerCase().includes('instagram')) {
        return (
          <svg className="w-5 h-5 text-white group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22H7.75A5.75 5.75 0 0 1 2 16.25V7.75A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25V7.75A4.25 4.25 0 0 0 16.25 3.5H7.75ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM17.25 5.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
          </svg>
        );
    }
    if (platformKey.toLowerCase().includes('youtube')) {
        return (
          <svg className="w-5 h-5 text-white group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        );
    }
    if (platformKey.toLowerCase().includes('discord')) {
        return (
          <svg className="w-5 h-5 text-white group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z" />
          </svg>
        );
    }
    if (platformKey.toLowerCase().includes('whatsapp')) {
        return (
          <svg className="w-5 h-5 text-white group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
             <path d="M17.472 14.382c-.297-.149-1.758-867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        );
    }
    return null;
  };

  const getLabel = (key: string) => {
    if (key === 'instagramBgmi') return 'Instagram BGMI';
    if (key === 'instagramFreeFire') return 'Instagram Free Fire';
    return key.charAt(0).toUpperCase() + key.slice(1);
  }

  return (
    <footer className="bg-black border-t border-medaan-primary/20 pt-20 pb-12">
      <div className="w-full px-6 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <img 
                src="https://medaan-esports-2.vercel.app/images/Logo.jpg" 
                alt="Medaan Esports Logo" 
                className="footer-logo bg-black border border-white/10 group-hover:border-medaan-primary/50 transition-colors site-logo" 
              />
              <span className="font-display text-2xl tracking-wider text-white group-hover:text-medaan-secondary transition-colors uppercase">MEDAAN ESPORTS</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-xs">
              {COMPANY_DETAILS.mission.split('.')[0]}.
            </p>
            <div className="flex flex-wrap gap-4">
               {/* Functional Social Links */}
               {Object.entries(COMPANY_DETAILS.socials).map(([platform, url]) => (
                 <a 
                   key={platform} 
                   href={url} 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-medaan-primary hover:scale-110 hover:border-medaan-primary transition-all duration-300 group shadow-lg shadow-black/20"
                   aria-label={getLabel(platform)}
                   title={getLabel(platform)}
                 >
                   {getSocialIcon(platform)}
                 </a>
               ))}
            </div>
          </div>

          {/* Links */}
          <div className="md:pl-10">
            <h4 className="font-display text-lg mb-8 text-white tracking-widest uppercase">Platform</h4>
            <ul className="space-y-4">
              <li><Link to="/tournaments" className="text-gray-400 hover:text-medaan-gold transition-colors text-sm uppercase tracking-wide">Tournaments</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-medaan-gold transition-colors text-sm uppercase tracking-wide">Scrims</Link></li>
              <li><Link to="/teams" className="text-gray-400 hover:text-medaan-gold transition-colors text-sm uppercase tracking-wide">Teams</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-medaan-gold transition-colors text-sm uppercase tracking-wide">Services</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display text-lg mb-8 text-white tracking-widest uppercase">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-medaan-gold transition-colors text-sm uppercase tracking-wide">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-medaan-gold transition-colors text-sm uppercase tracking-wide">Contact</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-medaan-gold transition-colors text-sm uppercase tracking-wide">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg mb-8 text-white tracking-widest uppercase">Contact</h4>
            <ul className="space-y-4">
              <li className="flex flex-col gap-1 text-sm text-gray-400">
                <span className="text-medaan-secondary font-bold uppercase text-xs">Email</span>
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="hover:text-white break-all transition-colors">{COMPANY_DETAILS.email}</a>
              </li>
              <li className="flex flex-col gap-1 text-sm text-gray-400">
                <span className="text-medaan-secondary font-bold uppercase text-xs">Phone</span>
                <div className="flex flex-col">
                  {COMPANY_DETAILS.phone.map(p => <span key={p}>{p}</span>)}
                </div>
              </li>
              <li className="flex flex-col gap-1 text-sm text-gray-400">
                <span className="text-medaan-secondary font-bold uppercase text-xs">Location</span>
                <span>{COMPANY_DETAILS.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-xs tracking-wider">© {new Date().getFullYear()} Medaan Esports. All rights reserved.</p>
          <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-gray-300 text-[10px] font-bold uppercase tracking-widest">Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;