'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Enhanced Tech Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90 bg-tech-enhanced"
          style={{
            backgroundImage: 'url(https://thumbs.dreamstime.com/b/abstract-digital-data-stream-world-glowing-code-binary-network-technology-concept-353218522.jpg)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 opacity-30" />

        {/* Enhanced Animated Tech Elements */}
        <div className="absolute inset-0">
          <div className="tech-grid opacity-40" />
          <div className="floating-particles" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <Navigation />

        {/* Hero Section */}
        <main className="flex-1 flex items-center justify-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="hero-container">
              <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 tracking-tight relative font-inter enhanced-text-shadow">
                <span className="hero-title">{t('heroTitle')}</span>
                <div className="hero-glow" />
              </h1>

              <p className="text-xl md:text-2xl text-white mb-12 max-w-2xl mx-auto leading-relaxed font-medium enhanced-surface p-6 rounded-2xl font-inter">
                {t('slogan')}
              </p>

              <Link
                href="/contact"
                className="enhanced-btn inline-block px-12 py-5 rounded-xl font-bold text-lg hover:scale-105 transition-all duration-300 enhanced-shadow font-inter"
              >
                {t('ctaButton')}
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </div>

      <style jsx>{`
        .tech-grid {
          background-image:
            linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: gridMove 20s linear infinite;
        }

        .floating-particles {
          background-image:
            radial-gradient(3px 3px at 20px 30px, rgba(147, 197, 253, 0.7), transparent),
            radial-gradient(2px 2px at 40px 70px, rgba(96, 165, 250, 0.6), transparent),
            radial-gradient(2px 2px at 90px 40px, rgba(59, 130, 246, 0.8), transparent),
            radial-gradient(1px 1px at 130px 80px, rgba(147, 197, 253, 0.7), transparent);
          background-repeat: repeat;
          background-size: 200px 100px;
          animation: particleFloat 15s ease-in-out infinite;
        }

        .hero-title {
          position: relative;
          z-index: 2;
        }

        .hero-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 120%;
          height: 120%;
          background: radial-gradient(ellipse, rgba(59, 130, 246, 0.4) 0%, transparent 70%);
          z-index: 1;
          animation: pulse 3s ease-in-out infinite;
        }

        .hero-container {
          animation: fadeInUp 1s ease-out;
        }

        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }

        @keyframes particleFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(120deg); }
          66% { transform: translateY(10px) rotate(240deg); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.1); }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
