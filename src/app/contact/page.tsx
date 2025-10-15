'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission (placeholder)
    alert('Message sent! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Tech Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-75"
          style={{
            backgroundImage: 'url(https://static.vecteezy.com/system/resources/previews/022/060/206/non_2x/programming-code-abstract-technology-background-of-software-developer-and-computer-script-generative-ai-photo.jpg)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 opacity-75" />

        {/* Animated elements */}
        <div className="absolute inset-0">
          <div className="tech-grid opacity-10" />
          <div className="digital-rain" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <Navigation />

        <main className="flex-1 py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 relative font-inter enhanced-text-shadow">
                <span className="relative z-10">{t('contactTitle')}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-300/30 to-transparent blur-lg" />
              </h1>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="contact-info card-enhanced p-8 enhanced-shadow">
                <h2 className="text-2xl font-bold text-white mb-6 font-inter">Get In Touch</h2>

                <div className="space-y-6">
                  <div className="contact-item flex items-center group">
                    <div className="text-2xl mr-4 group-hover:scale-110 transition-transform duration-300">📧</div>
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-blue-200 transition-colors font-inter">{t('contactEmail')}</h3>
                      <p className="text-white font-inter">cozy3co@gmail.com</p>
                    </div>
                  </div>

                  <div className="contact-item flex items-center group">
                    <div className="text-2xl mr-4 group-hover:scale-110 transition-transform duration-300">📱</div>
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-blue-200 transition-colors font-inter">{t('contactPhone')}</h3>
                      <p className="text-white font-inter">+60 111 261 5955</p>
                    </div>
                  </div>

                  <div className="contact-item flex items-center group">
                    <div className="text-2xl mr-4 group-hover:scale-110 transition-transform duration-300">🏢</div>
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-blue-200 transition-colors font-inter">Company</h3>
                      <p className="text-white font-inter">3-Code by Cozy Company</p>
                      <p className="text-white text-sm font-inter">Registered IT Services Provider, Malaysia</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="contact-form card-enhanced p-8 enhanced-shadow">
                <h2 className="text-2xl font-bold text-white mb-6 font-inter">{t('contactForm')}</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="form-group">
                    <label htmlFor="name" className="block text-white font-medium mb-2 font-inter">
                      {t('nameLabel')}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white bg-opacity-80 text-white rounded-lg border border-black border-opacity-75 focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:bg-opacity-90"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="block text-white font-medium mb-2 font-inter">
                      {t('emailLabel')}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white bg-opacity-80 text-white rounded-lg border border-black border-opacity-75 focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:bg-opacity-90"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="block text-white font-medium mb-2 font-inter">
                      {t('messageLabel')}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-white bg-opacity-80 text-white rounded-lg border border-black border-opacity-75 focus:ring-2 focus:ring-orange-400 focus:border-transparent resize-vertical transition-all duration-300 hover:bg-opacity-90"
                    />
                  </div>

                  <button
                    type="submit"
                    className="submit-button w-full bg-black text-orange-400 px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-all duration-300 border-2 border-orange-400 hover:border-orange-300 hover:shadow-lg hover:shadow-orange-500/30"
                  >
                    {t('submitButton')}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>

      <style jsx>{`
        .tech-grid {
          background-image:
            linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px);
          background-size: 70px 70px;
          animation: gridMove 35s linear infinite;
        }

        .digital-rain {
          background-image:
            linear-gradient(transparent 50%, rgba(255,255,255,0.03) 50%),
            linear-gradient(90deg, transparent 50%, rgba(255,255,255,0.03) 50%);
          background-size: 2px 20px, 20px 2px;
          animation: rainFall 10s linear infinite;
        }

        .contact-info, .contact-form {
          animation: fadeInUp 0.8s ease-out;
        }

        .contact-form {
          animation-delay: 0.2s;
        }

        .contact-item {
          animation: slideInLeft 0.6s ease-out;
          animation-fill-mode: forwards;
          opacity: 0;
          transform: translateX(-30px);
        }

        .contact-item:nth-child(1) { animation-delay: 0.3s; }
        .contact-item:nth-child(2) { animation-delay: 0.5s; }
        .contact-item:nth-child(3) { animation-delay: 0.7s; }

        .form-group {
          animation: slideInRight 0.6s ease-out;
          animation-fill-mode: forwards;
          opacity: 0;
          transform: translateX(30px);
        }

        .form-group:nth-child(1) { animation-delay: 0.4s; }
        .form-group:nth-child(2) { animation-delay: 0.6s; }
        .form-group:nth-child(3) { animation-delay: 0.8s; }

        .submit-button {
          animation: fadeInUp 0.8s ease-out 1s;
          animation-fill-mode: forwards;
          opacity: 0;
          transform: translateY(30px);
        }

        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(70px, 70px); }
        }

        @keyframes rainFall {
          0% { transform: translateY(-20px); }
          100% { transform: translateY(20px); }
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
