import { useState } from 'react';
import { Twitter, Youtube, Facebook, Music, ArrowRight, CheckCircle, Globe, Zap } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState('market');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleNavClick = (page: string) => {
    setActivePage(page);
    const element = document.getElementById(`section-${page}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! Your project proposal has been sent to Progmmia. We will contact you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const marketItems = [
    {
      name: 'CyberVault.io',
      price: 2400,
      description: 'Premium security-focused domain perfect for cybersecurity and data protection businesses',
      tags: ['Security', 'Tech', 'Enterprise'],
      image: 'https://images.pexels.com/photos/60504/security-lock-password-60504.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Hashop.com',
      price: 1850,
      description: 'Versatile e-commerce domain ideal for digital marketplace platforms and online retailers',
      tags: ['E-Commerce', 'Marketplace', 'Digital'],
      image: 'https://images.pexels.com/photos/3962286/pexels-photo-3962286.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Shopiha.net',
      price: 1200,
      description: 'Modern retail domain great for online shops and consumer-facing brands',
      tags: ['Retail', 'Online Store', 'Brand'],
      image: 'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
  ];

  const countryDomains = [
    {
      region: 'English Market',
      description: 'Global reach with premium English language domains',
      domains: [
        { name: 'GlobalAssets.com', badge: 'Exclusive', description: 'International investment and assets platform' },
        { name: 'CloudNexus.io', badge: 'Premium', description: 'Cloud computing and infrastructure services' },
      ],
    },
    {
      region: 'Marché Français',
      description: 'Domaines premium pour le marché francophone',
      domains: [
        { name: 'ExpertiseDigitale.fr', badge: 'Rare', description: 'Agence de conseil en transformation numérique' },
        { name: 'VenteWeb.com', badge: 'Business', description: 'Plateforme de vente en ligne et e-commerce' },
      ],
    },
    {
      region: 'Mercato Italiano',
      description: 'Domini premium per il mercato italiano',
      domains: [
        { name: 'ModaVeloce.it', badge: 'Lusso', description: 'Boutique di moda online e abbigliamento designer' },
        { name: 'StudioAlpha.com', badge: 'Pro', description: 'Agenzia creativa e studio di progettazione' },
      ],
    },
  ];

  const features = [
    { icon: <Globe className="w-8 h-8" />, title: 'Global Reach', desc: 'Expand your business worldwide with premium domain names' },
    { icon: <Zap className="w-8 h-8" />, title: 'Instant Setup', desc: 'Quick activation and seamless integration with your services' },
    { icon: <CheckCircle className="w-8 h-8" />, title: 'Verified Domains', desc: 'All domains are authentic and legally secured' },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/95 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col items-center gap-6">
          <a
            href="#section-market"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('market');
            }}
            className="text-7xl md:text-8xl font-black italic text-center tracking-tighter"
            style={{
              background: 'linear-gradient(135deg, #1e293b 0%, #00BFFF 30%, #0070f3 70%, #1e293b 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'shine 6s ease-in-out infinite',
            }}
          >
            DOMINIHA
          </a>

          <p className="text-center text-slate-600 text-lg max-w-2xl">Discover and invest in premium domain names that elevate your digital presence and business growth</p>

          <nav className="flex gap-3 flex-wrap justify-center">
            {['market', 'idea', 'country'].map((page) => (
              <button
                key={page}
                onClick={() => handleNavClick(page)}
                className={`px-8 py-3 rounded-lg font-bold text-base uppercase tracking-wide transition-all duration-300 ${
                  activePage === page
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow-lg scale-105'
                    : 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                }`}
              >
                {page === 'market' ? 'Market' : page === 'idea' ? 'Your Idea' : 'Country'}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <style>{`
        @keyframes shine {
          0%, 100% { background-position: 0% center; }
          50% { background-position: 100% center; }
        }
      `}</style>

      <main className="max-w-7xl mx-auto">
        <section id="section-market" className="py-20 px-4">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Premium Domain Portfolio</h2>
            <p className="text-xl text-slate-600">Handpicked domains for forward-thinking entrepreneurs and enterprises</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {marketItems.map((item) => (
              <div key={item.name} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2">
                <div className="h-48 bg-gradient-to-br from-cyan-400 to-blue-500 relative overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-70" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300"></div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black text-slate-900 mb-2">{item.name}</h3>
                  <p className="text-slate-600 text-sm mb-4">{item.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-xs font-bold bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-cyan-500">${item.price}</span>
                    <a href="#" className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black px-6 py-3 rounded-lg transition-colors">
                      Details <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-12 border border-cyan-200">
            <h3 className="text-2xl font-black text-slate-900 mb-8">Why Choose DOMINIHA?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 text-cyan-500">{feature.icon}</div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">{feature.title}</h4>
                    <p className="text-slate-600 text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="section-idea" className="py-20 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Got an Idea?</h2>
            <p className="text-xl text-slate-600 mb-12">Share your vision with us. Let's turn your digital dream into reality with the perfect domain and services.</p>

            <div className="bg-white rounded-2xl shadow-xl p-12 border border-slate-200">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2">Full Name or Company</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Enter your name or company name"
                    required
                    className="w-full px-5 py-4 border border-slate-300 rounded-xl text-base focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-200 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    placeholder="your@email.com"
                    required
                    className="w-full px-5 py-4 border border-slate-300 rounded-xl text-base focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-200 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2">Your Digital Vision</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    placeholder="Tell us about your project, business idea, or domain requirements..."
                    rows={8}
                    required
                    className="w-full px-5 py-4 border border-slate-300 rounded-xl text-base focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-200 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white font-black text-lg py-4 rounded-xl transition-all duration-300 uppercase tracking-wide shadow-lg hover:shadow-xl"
                >
                  Submit Your Proposal
                </button>
              </form>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-black text-cyan-500 mb-2">24h</div>
                <p className="text-slate-600 font-semibold">Response Time</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-cyan-500 mb-2">100%</div>
                <p className="text-slate-600 font-semibold">Secure Process</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-cyan-500 mb-2">500+</div>
                <p className="text-slate-600 font-semibold">Happy Clients</p>
              </div>
            </div>
          </div>
        </section>

        <section id="section-country" className="py-20 px-4">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-12">International Markets</h2>
          <div className="space-y-12">
            {countryDomains.map((section, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-lg p-10 border border-slate-200">
                <div className="mb-8 pb-6 border-b-2 border-cyan-300">
                  <h3 className="text-3xl font-black text-slate-900 mb-2">{section.region}</h3>
                  <p className="text-slate-600">{section.description}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {section.domains.map((domain) => (
                    <div key={domain.name} className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl hover:shadow-md transition-all duration-300">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-2xl font-black text-slate-900">{domain.name}</h4>
                          <p className="text-slate-600 text-sm mt-1">{domain.description}</p>
                        </div>
                        <span className="bg-cyan-100 text-cyan-800 font-bold text-xs px-4 py-2 rounded-full whitespace-nowrap ml-4">
                          {domain.badge}
                        </span>
                      </div>
                      <a href="#" className="inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-bold mt-4">
                        Learn More <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-20 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h4 className="text-2xl font-black mb-4">DOMINIHA</h4>
              <p className="text-slate-400 text-sm">Premium domain marketplace for ambitious entrepreneurs and enterprises worldwide.</p>
            </div>
            <div>
              <h5 className="font-bold text-white mb-4">Quick Links</h5>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#section-market" className="hover:text-cyan-400 transition-colors">Browse Domains</a></li>
                <li><a href="#section-idea" className="hover:text-cyan-400 transition-colors">Submit Idea</a></li>
                <li><a href="#section-country" className="hover:text-cyan-400 transition-colors">Markets</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-white mb-4">Services</h5>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Domain Search</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Consulting</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Support</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-white mb-4">Connect With Us</h5>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-500 transition-colors">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-500 transition-colors">
                  <Youtube size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-500 transition-colors">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-500 transition-colors">
                  <Music size={18} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-slate-400 text-sm">© 2026 DOMINIHA BY PROGMMIA LLC. All rights reserved.</p>
              <div className="flex gap-6 mt-4 md:mt-0 text-slate-400 text-sm">
                <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-cyan-400 transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
