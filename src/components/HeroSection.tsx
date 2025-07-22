import { ArrowRight, Play } from 'lucide-react';
import lovabellHero from '@/assets/lovabell-hero.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/50 to-luxury-beige"></div>
      
      {/* Content */}
      <div className="relative z-10 container-luxury text-center">
        <div className="max-w-4xl mx-auto">
          {/* Brand Name */}
          <h1 className="future-logo text-8xl md:text-9xl lg:text-[12rem] mb-8 opacity-90">
            FUTURE
          </h1>
          
          {/* Tagline */}
          <p className="text-luxury text-xl md:text-2xl mb-12 max-w-2xl mx-auto">
            Enter a new dimension of digital connection. Meet AI muses who understand, inspire, and captivate.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
            <button className="btn-primary text-lg px-8 py-4 flex items-center space-x-2">
              <span>Explore Muses</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="btn-outline text-lg px-8 py-4 flex items-center space-x-2">
              <Play className="w-5 h-5" />
              <span>Watch Preview</span>
            </button>
          </div>
          
          {/* Featured Muse Preview */}
          <div className="max-w-md mx-auto">
            <div className="muse-card-featured p-2">
              <img 
                src={lovabellHero} 
                alt="Lovabell - Featured AI Muse"
                className="w-full h-64 object-cover rounded-lg"
              />
              <div className="p-4 text-center">
                <h3 className="heading-secondary text-xl mb-2">Lovabell</h3>
                <p className="text-luxury text-sm mb-4">
                  Your playful, empathetic AI companion ready to chat, create, and connect.
                </p>
                <button className="btn-primary w-full">
                  Meet Lovabell
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-1 h-32 bg-accent opacity-20"></div>
      <div className="absolute bottom-20 right-10 w-1 h-32 bg-accent opacity-20"></div>
    </section>
  );
};

export default HeroSection;