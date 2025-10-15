'use client';

import { useLanguage } from '@/lib/language-context';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Tech Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
          style={{
            backgroundImage: 'url(https://thumbs.dreamstime.com/b/circuit-programming-big-data-server-information-technology-software-coding-digital-future-internet-crypto-computer-code-399713290.jpg)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 opacity-75" />

        {/* Animated elements */}
        <div className="absolute inset-0">
          <div className="tech-grid opacity-15" />
          <div className="floating-dots" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <Navigation />

        <main className="flex-1 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 relative font-inter enhanced-text-shadow">
                <span className="relative z-10">{t('aboutTitle')}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-300/30 to-transparent blur-lg" />
              </h1>
            </div>

            <div className="about-content card-enhanced p-8 md:p-12 mb-12 hover:scale-102 transition-all duration-500">
              <p className="text-lg md:text-xl text-white leading-relaxed text-justify relative z-10 font-inter">
                {t('aboutIntro')}
              </p>
            </div>

            {/* Additional Company Highlights */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="highlight-card text-center card-enhanced p-6 hover:scale-105 transition-all duration-500 group">
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">🏆</div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-200 transition-colors font-inter">Professional Excellence</h3>
                <p className="text-white font-inter">Delivering high-quality IT solutions with industry best practices</p>
              </div>

              <div className="highlight-card text-center card-enhanced p-6 hover:scale-105 transition-all duration-500 group">
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">✅</div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-200 transition-colors font-inter">Compliance Ready</h3>
                <p className="text-white font-inter">BNM/AMLA compliant solutions for regulated industries</p>
              </div>

              <div className="highlight-card text-center card-enhanced p-6 hover:scale-105 transition-all duration-500 group">
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">🇲🇾</div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-200 transition-colors font-inter">Malaysia Registered</h3>
                <p className="text-white font-inter">Officially registered IT services provider in Malaysia</p>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>

      <style jsx>{`
        .tech-grid {
          background-image:
            linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px);
          background-size: 40px 40px;
          animation: gridMove 30s linear infinite;
        }

        .floating-dots {
          background-image:
            radial-gradient(3px 3px at 30px 50px, rgba(255,255,255,0.2), transparent),
            radial-gradient(2px 2px at 80px 20px, rgba(255,255,255,0.3), transparent),
            radial-gradient(1px 1px at 120px 90px, rgba(255,255,255,0.4), transparent);
          background-repeat: repeat;
          background-size: 150px 120px;
          animation: dotsFloat 20s ease-in-out infinite;
        }

        .about-content {
          animation: fadeInUp 0.8s ease-out;
        }

        .highlight-card {
          animation: fadeInUp 1s ease-out;
          animation-fill-mode: forwards;
          opacity: 0;
          transform: translateY(30px);
        }

        .highlight-card:nth-child(1) { animation-delay: 0.2s; }
        .highlight-card:nth-child(2) { animation-delay: 0.4s; }
        .highlight-card:nth-child(3) { animation-delay: 0.6s; }

        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(40px, 40px); }
        }

        @keyframes dotsFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(180deg); }
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
