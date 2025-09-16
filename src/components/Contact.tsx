import { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Message Sent!',
      description: "Thank you for your message. I'll get back to you soon.",
    });
    setFormData({ name: '', email: '', message: '' });
  };

  const handleDownloadEbook = () => {
    toast({
      title: 'Download Started',
      description: 'Your free ebook is being downloaded. Check your downloads folder.',
    });
  };

  return (
    <section id="contact" className="section-padding bg-primary-dark/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="fade-in-delay-1">
            <div className="card-professional border border-primary/20 shadow-lg">
              <h3 className="heading-card bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                Send a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-primary/30 rounded-xl
                               focus:outline-none focus:ring-2 focus:ring-primary/40
                               focus:border-primary transition-colors bg-white/5"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-primary/30 rounded-xl
                               focus:outline-none focus:ring-2 focus:ring-primary/40
                               focus:border-primary transition-colors bg-white/5"
                    placeholder="your.email@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-primary/30 rounded-xl
                               focus:outline-none focus:ring-2 focus:ring-primary/40
                               focus:border-primary transition-colors resize-none bg-white/5"
                    placeholder="Tell me about your business challenges and how I can help..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-hero w-full group bg-primary hover:bg-primary-glow
                             text-white border-none transition-colors"
                >
                  Send Message
                  <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information & Free Ebook */}
          <div className="space-y-8 fade-in-delay-2">
            {/* Contact Info */}
            <div className="card-professional border border-primary/20 shadow-lg">
              <h3 className="heading-card bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                Get In Touch
              </h3>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: 'paragpw@yahoo.com' },
                  { icon: Phone, label: 'Phone', value: '9766661737' },
                  {
                    icon: MapPin,
                    label: 'Address',
                    value:
                      'PLOT NO. 1469, VAISHALI, NAGAR NGP, Dr.Ambedkar Marg, Nagpur, Maharashtra, India, 440017',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-center">
                    <div className="w-10 h-10 bg-primary/15 rounded-lg flex items-center justify-center mr-4">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{item.label}</p>
                      <p className="text-foreground/70">{item.value}</p>
                    </div>
                  </div>
                ))}

                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary/15 rounded-lg flex items-center justify-center mr-4">
                    <Linkedin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">LinkedIn</p>
                    <a
                      href="https://linkedin.com/in/parag-wasnik"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary-glow transition-colors"
                    >
                      Connect with me
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Free Ebook */}
            <div className="card-achievement border border-primary/20 shadow-md">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-glow to-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Download className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Free Business Growth Ebook</h3>
                <p className="text-foreground/70 mb-6">
                  Get my comprehensive guide "10 Proven Strategies for Business Acceleration"
                  – packed with actionable insights and real-world case studies.
                </p>
                <button
                  onClick={handleDownloadEbook}
                  className="btn-hero w-full bg-primary hover:bg-primary-glow text-white"
                >
                  Download Free Ebook
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
