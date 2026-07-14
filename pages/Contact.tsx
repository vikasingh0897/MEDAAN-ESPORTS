import React from 'react';
import { COMPANY_DETAILS } from '../constants';
import Button from '../components/Button';
import ScrollReveal from '../components/ScrollReveal';

const Contact: React.FC = () => {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <ScrollReveal animation="animate-slide-in-left">
          <div>
            <h1 className="font-display text-5xl font-bold mb-8">Get in Touch</h1>
            <p className="text-xl text-gray-400 mb-12">
              Have questions about tournaments, sponsorships, or just want to say hi? We'd love to hear from you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full bg-medaan-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-medaan-primary transition-colors">
                  <svg className="w-6 h-6 text-medaan-primary group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Email</h3>
                  <p className="text-gray-400">{COMPANY_DETAILS.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full bg-medaan-secondary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-medaan-secondary transition-colors">
                  <svg className="w-6 h-6 text-medaan-secondary group-hover:text-black transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Phone</h3>
                  {COMPANY_DETAILS.phone.map(p => <p key={p} className="text-gray-400">{p}</p>)}
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full bg-medaan-accent/20 flex items-center justify-center flex-shrink-0 group-hover:bg-medaan-accent transition-colors">
                  <svg className="w-6 h-6 text-medaan-accent group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Location</h3>
                  <p className="text-gray-400">{COMPANY_DETAILS.address}</p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Google Form Link Card */}
        <ScrollReveal animation="animate-slide-in-right" delay="200ms">
          <div className="bg-gray-900 border border-white/10 p-12 rounded-2xl shadow-2xl flex flex-col items-center text-center h-full justify-center relative overflow-hidden group hover:border-medaan-primary/50 transition-colors">
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-medaan-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-medaan-primary/10 transition-colors"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-medaan-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 group-hover:bg-medaan-secondary/10 transition-colors"></div>
            
            <div className="w-20 h-20 bg-medaan-primary/10 rounded-full flex items-center justify-center mb-6 border border-medaan-primary/30 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_20px_rgba(91,44,247,0.2)]">
               <svg className="w-10 h-10 text-medaan-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
               </svg>
            </div>
            
            <h3 className="text-3xl font-display font-bold text-white mb-4">Send us a Message</h3>
            <p className="text-gray-400 mb-10 max-w-sm leading-relaxed">
              Fill out our official contact form for tournament registration queries, sponsorship opportunities, or general support.
            </p>
            
            <a 
              href="https://docs.google.com/forms/d/e/1FAIpQLSd3U6X8Z2MrtiZfXX6jJr-z5zitZ7oh6B1-VkWvssDsCXTlrw/viewform?usp=dialog" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full max-w-xs"
            >
              <Button fullWidth size="lg" className="rounded-none skew-x-[-5deg]">
                 <span className="skew-x-[5deg]">Open Contact Form</span>
              </Button>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default Contact;