"use client";


import React, { useState, useEffect } from 'react';

export default function AtyaLawFirm() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="font-sans">
      {/* Top Bar */}
      <div className="bg-slate-800 text-white text-xs py-2 px-4 md:px-16">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex gap-4">
            <span>📞 +977-1-4XXXXXX</span>
            <span className="hidden md:inline">✉️ info@atyalaw.com.np</span>
          </div>
          <div className="flex gap-2">
            <a href="#" className="hover:text-blue-400">f</a>
            <a href="#" className="hover:text-blue-400">t</a>
            <a href="#" className="hover:text-blue-400">in</a>
          </div>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className={`bg-white border-b sticky top-0 z-50 ${scrolled ? 'shadow-md' : ''}`}>
        <div className="px-4 md:px-16 py-4 flex justify-between items-center max-w-7xl mx-auto">
          <a href="#home" className="text-2xl font-bold text-slate-800">
            ATYA <span className="text-blue-600">LAW</span>
          </a>
          
          <ul className="hidden lg:flex items-center gap-1">
            {['Home', 'About Us', 'Practice Areas', 'Our Team', 'Publications', 'Contact'].map(link => (
              <li key={link}>
                <a 
                  href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                  className="px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded text-sm font-medium"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
          
          <button 
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
        
        {mobileMenuOpen && (
          <div className="lg:hidden border-t bg-white">
            <ul className="flex flex-col">
              {['Home', 'About Us', 'Practice Areas', 'Our Team', 'Publications', 'Contact'].map(link => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                    className="block px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 border-b"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative px-4 md:px-16 py-24 md:py-40 max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="text-blue-400 text-sm font-semibold mb-4 uppercase">Leading Law Firm in Nepal</div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Expert Legal Services<br />
              <span className="text-blue-400">Since 2009</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
              Atya Law Firm provides comprehensive legal solutions with a focus on commercial, civil, and regulatory matters across Nepal.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded">
                Schedule Consultation →
              </a>
              <a href="#about-us" className="px-6 py-3 border-2 border-white hover:bg-white hover:text-slate-900 text-white font-semibold rounded">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about-us" className="py-16 md:py-24 px-4 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-blue-600 text-sm font-bold mb-3 uppercase">About Atya Law</div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                A Trusted Name in Nepalese Legal Services
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Atya Law Firm was founded in 2009 with a vision to provide institutional legal services across multiple practice areas. We pioneered a new approach to legal practice in Nepal.
                </p>
                <p>
                  Over the years, we have evolved into a full-service law firm recognized for our expertise in commercial, civil, and regulatory matters.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="border-l-4 border-blue-600 pl-4">
                  <div className="text-3xl font-bold text-blue-600">40+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <div className="text-3xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-gray-600">Clients Served</div>
                </div>
              </div>
            </div>
            <div className="bg-slate-100 p-8 rounded-lg">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Our Core Values</h3>
              <div className="space-y-4">
                {[
                  { title: 'Client Responsiveness', desc: 'Swift response to needs' },
                  { title: 'Quality Service', desc: 'Delivery within timelines' },
                  { title: 'Professional Excellence', desc: 'Highest standards' },
                  { title: 'Solution-Oriented', desc: 'Practical approach' }
                ].map((value, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                    <div>
                      <div className="font-semibold text-slate-900">{value.title}</div>
                      <div className="text-sm text-gray-600">{value.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section id="practice-areas" className="py-16 md:py-24 px-4 md:px-16 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-blue-600 text-sm font-bold mb-3 uppercase">Our Expertise</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Practice Areas</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Specialized legal solutions tailored to client needs across diverse sectors.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Foreign Investment & Business',
              'Corporate & Commercial Law',
              'Banking & Finance',
              'Real Estate & Property',
              'Tax & Revenue',
              'Intellectual Property',
              'Labor & Employment',
              'Litigation & Dispute Resolution',
              'Energy & Infrastructure'
            ].map((practice, i) => (
              <div key={i} className="bg-white p-6 rounded-lg border border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all">
                <h3 className="text-lg font-bold text-slate-900 mb-3">{practice}</h3>
                <p className="text-sm text-gray-600 mb-4">Comprehensive legal services and expert guidance.</p>
                <a href="#" className="text-blue-600 text-sm font-semibold">Learn More →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="our-team" className="py-16 md:py-24 px-4 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-blue-600 text-sm font-bold mb-3 uppercase">Legal Experts</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Team</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Advocate Ram P. Sharma', position: 'Senior Partner', area: 'Corporate Law' },
              { name: 'Advocate Meena Adhikari', position: 'Partner', area: 'Banking & Finance' },
              { name: 'Advocate Krishna Bhattarai', position: 'Partner', area: 'Litigation' }
            ].map((member, i) => (
              <div key={i} className="bg-slate-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white text-4xl font-bold">
                  {member.name.split(' ').filter(n => n.startsWith('A') || n.endsWith('.')).map(n => n[0]).join('')}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                  <div className="text-blue-600 text-sm font-semibold mb-2">{member.position}</div>
                  <div className="text-sm text-gray-600">{member.area}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications */}
      <section id="publications" className="py-16 md:py-24 px-4 md:px-16 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-blue-600 text-sm font-bold mb-3 uppercase">Insights</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Publications & Updates</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { date: 'Mar 15, 2024', title: 'Foreign Investment Regulations 2024' },
              { date: 'Feb 28, 2024', title: 'Corporate Governance Guidelines' },
              { date: 'Jan 20, 2024', title: 'Cross-Border Tax Implications' }
            ].map((pub, i) => (
              <div key={i} className="bg-white rounded-lg overflow-hidden border hover:shadow-lg transition-all">
                <div className="h-32 bg-gradient-to-br from-blue-600 to-blue-800"></div>
                <div className="p-6">
                  <span className="text-xs text-gray-500">{pub.date}</span>
                  <h3 className="text-lg font-bold text-slate-900 my-3">{pub.title}</h3>
                  <a href="#" className="text-blue-600 text-sm font-semibold">Read More →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24 px-4 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-blue-600 text-sm font-bold mb-3 uppercase">Get in Touch</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Contact Us</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '📍', title: 'Office', detail: 'Putalisadak, Kathmandu' },
              { icon: '📞', title: 'Phone', detail: '+977-1-4XXXXXX' },
              { icon: '✉️', title: 'Email', detail: 'info@atyalaw.com.np' }
            ].map((item, i) => (
              <div key={i} className="bg-slate-50 p-6 rounded-lg text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.detail}</p>
              </div>
            ))}
          </div>
          
          <div className="bg-slate-50 p-8 rounded-lg max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Send Message</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <input type="text" placeholder="Full Name" className="px-4 py-3 border rounded focus:outline-none focus:border-blue-600 bg-white" />
              <input type="email" placeholder="Email" className="px-4 py-3 border rounded focus:outline-none focus:border-blue-600 bg-white" />
              <input type="tel" placeholder="Phone" className="px-4 py-3 border rounded focus:outline-none focus:border-blue-600 bg-white" />
              <input type="text" placeholder="Subject" className="px-4 py-3 border rounded focus:outline-none focus:border-blue-600 bg-white" />
              <textarea placeholder="Message" rows={4} className="md:col-span-2 px-4 py-3 border rounded focus:outline-none focus:border-blue-600 bg-white resize-none"></textarea>
              <button className="md:col-span-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded">Submit Message</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 md:px-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-xl font-bold mb-4">ATYA <span className="text-blue-400">LAW</span></div>
            <p className="text-gray-400 text-sm">Expert legal services since 2009.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-400">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400">Practice Areas</a></li>
              <li><a href="#" className="hover:text-blue-400">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Practice Areas</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-400">Corporate Law</a></li>
              <li><a href="#" className="hover:text-blue-400">Real Estate</a></li>
              <li><a href="#" className="hover:text-blue-400">Litigation</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-sm text-gray-400">Kathmandu, Nepal<br />+977-1-4XXXXXX</p>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-6 text-center text-sm text-gray-400">
          © 2024 Atya Law Firm. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}