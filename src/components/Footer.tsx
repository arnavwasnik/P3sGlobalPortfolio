import { Mail, Phone, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-emerald-900 text-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-[#D3AF37]">
              P3S Global
            </h3>
            <p className="text-emerald-100/80 mb-4">
              Transforming businesses through strategic consulting and operational excellence.
            </p>
            <div className="flex space-x-4">
              {[
                { Icon: Mail, href: 'mailto:contact@p3sglobal.com' },
                { Icon: Phone, href: 'tel:+919876543210' },
                { Icon: Linkedin, href: 'https://linkedin.com/in/parag-wasnik' },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg flex items-center justify-center bg-emerald-800 hover:bg-emerald-700 transition-all duration-300
                             shadow-md hover:shadow-[#D3AF37]/40 hover:scale-105"
                >
                  <Icon className="h-5 w-5 text-[#D3AF37]" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-[#D3AF37]">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'About Me', id: 'about' },
                { label: 'Services', id: 'services' },
                { label: 'Achievements', id: 'achievements' },
                { label: 'Gallery', id: 'gallery' },
                { label: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() =>
                      document.getElementById(link.id)?.scrollIntoView({
                        behavior: 'smooth',
                      })
                    }
                    className="text-emerald-100/80 hover:text-[#D3AF37] transition-colors duration-300
                               hover:drop-shadow-[0_0_6px_#D3AF37]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-[#D3AF37]">Contact</h4>
            <div className="space-y-2 text-emerald-100/80">
              <p>contact@p3sglobal.com</p>
              <p>+91 98765 43210</p>
              <p>Mumbai, India</p>
              <p className="font-medium text-[#D3AF37]">
                P3SGlobal.com
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-emerald-700 mt-8 pt-8 text-center">
          <p className="text-emerald-100/70">
            &copy; {currentYear} P3S Global - Parag Wasnik. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
