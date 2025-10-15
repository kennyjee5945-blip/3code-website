'use client';

import { useLanguage } from '@/lib/language-context';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      title: t('service1Title'),
      description: t('service1Desc'),
      icon: '💻'
    },
    {
      title: t('service2Title'),
      description: t('service2Desc'),
      icon: '☁️'
    },
    {
      title: t('service3Title'),
      description: t('service3Desc'),
      icon: '🔗'
    },
    {
      title: t('service4Title'),
      description: t('service4Desc'),
      icon: '🔒'
    },
    {
      title: t('service5Title'),
      description: t('service5Desc'),
      icon: '💡'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Enhanced Tech Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90 bg-tech-enhanced"
          style={{
            backgroundImage: 'url(https://static.vecteezy.com/system/resources/previews/022/059/174/non_2x/programming-code-abstract-technology-background-of-software-developer-and-computer-script-generative-ai-photo.jpg)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 opacity-30" />

        {/* Animated grid */}
        <div className="absolute inset-0">
          <div className="tech-grid opacity-30" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <Navigation />

        <main className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 relative font-inter enhanced-text-shadow">
                <span className="relative z-10">{t('servicesTitle')}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-300/30 to-transparent blur-lg" />
              </h1>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="card-enhanced p-8 hover:scale-105 transition-all duration-500 enhanced-shadow group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-4xl mb-6 text-center group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-200 transition-colors font-inter">
                    {service.title}
                  </h3>
                  <p className="text-white leading-relaxed font-inter">
                    {service.description}
                  </p>
                </div>
              ))}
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
          background-size: 60px 60px;
          animation: gridMove 25s linear infinite;
        }

        .card-enhanced {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
          transform: translateY(30px);
        }

        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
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
