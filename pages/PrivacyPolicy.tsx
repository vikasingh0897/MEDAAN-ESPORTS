import React from 'react';
import ScrollReveal from '../components/ScrollReveal';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-gray-300">
      <ScrollReveal>
        <div className="mb-12 text-center">
          <h1 className="font-display text-5xl font-bold text-white uppercase mb-6">Privacy Policy</h1>
          <p className="text-lg">Medaan Esports</p>
        </div>

        <div className="space-y-12 leading-relaxed">
          <section>
            <h2 className="font-display text-2xl text-white uppercase mb-4">1. Information We Collect</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Personal Information:</strong> When you register for tournaments or create a profile, we collect details such as your Name, Email Address, Phone Number, Date of Birth, and In-Game Name (IGN).</li>
              <li><strong>Usage Data:</strong> We collect information about how you interact with our website, including IP addresses, browser types, and pages visited.</li>
              <li><strong>Payment Information:</strong> For prize distributions and entry fees (if applicable), we may collect payment details such as UPI IDs or bank account information.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl text-white uppercase mb-4">2. How We Use Your Information</h2>
            <p className="mb-4">We use your data to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Process tournament registrations and verify player identity.</li>
              <li>Distribute prize money securely and accurately.</li>
              <li>Communicate updates regarding match schedules, rules, and results.</li>
              <li>Improve website functionality and user experience.</li>
              <li>Ensure fair play and prevent fraud or cheating.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl text-white uppercase mb-4">3. Information Sharing and Disclosure</h2>
            <p>We do not sell or rent your personal information. We may share data only with:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li><strong>Service Providers:</strong> Third-party partners who assist in payment processing or website hosting.</li>
              <li><strong>Legal Compliance:</strong> If required by law or government authorities.</li>
              <li><strong>Sponsors & Partners:</strong> In some cases, aggregated (non-personal) data may be shared with sponsors for analytics.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl text-white uppercase mb-4">4. Data Security</h2>
            <p>We implement industry-standard security measures to protect your personal information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-white uppercase mb-4">5. Minors</h2>
            <p>Our platform is intended for users eligible to compete in esports tournaments. If you are under 13, please obtain parent/guardian consent before providing any personal information.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-white uppercase mb-4">6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Access the personal data we hold about you.</li>
              <li>Request correction of inaccurate data.</li>
              <li>Request deletion of your account and data (subject to legal or operational retention requirements).</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl text-white uppercase mb-4">7. Cookies</h2>
            <p>We use cookies to enhance your experience. You can choose to disable cookies through your browser settings, though some features of the website may not function properly.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-white uppercase mb-4">8. Third-Party Links</h2>
            <p>Our website may contain links to third-party sites. We are not responsible for the privacy practices or content of those external sites.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-white uppercase mb-4">9. Updates to Privacy Policy</h2>
            <p>We may update this policy from time to time. Any changes will be posted on this page with the updated date.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-white uppercase mb-4">10. Contact Us</h2>
            <p>If you have any questions regarding this Privacy Policy, please contact us at:</p>
            <div className="mt-4 bg-white/5 p-6 rounded-xl border border-white/10">
              <p className="mb-2"><span className="text-medaan-primary font-bold">Email:</span> <a href="mailto:medaanoffreefire@gmail.com" className="hover:text-white transition-colors">medaanoffreefire@gmail.com</a></p>
              <p><span className="text-medaan-primary font-bold">Phone:</span> 6350386431 / 8561067438</p>
            </div>
          </section>
        </div>
      </ScrollReveal>
    </div>
  );
};

export default PrivacyPolicy;