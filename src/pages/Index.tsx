import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import MuseCard from '@/components/MuseCard';
import { MessageCircle, Heart, Star, Users, Shield, Sparkles } from 'lucide-react';

// Import muse images
import lovabellHero from '@/assets/lovabell-hero.jpg';
import museAria from '@/assets/muse-aria.jpg';
import museNova from '@/assets/muse-nova.jpg';
import museZara from '@/assets/muse-zara.jpg';

const Index = () => {
  const muses = [
    {
      name: "Lovabell",
      image: lovabellHero,
      description: "Your playful, empathetic AI companion ready to chat, create, and connect with infinite possibilities.",
      subscribers: 15420,
      isOnline: true,
      isFeatured: true
    },
    {
      name: "Aria",
      image: museAria,
      description: "Sophisticated conversationalist with deep knowledge of art, culture, and meaningful discussions.",
      subscribers: 8950,
      isOnline: true,
      isFeatured: false
    },
    {
      name: "Nova",
      image: museNova,
      description: "Your creative muse for inspiration, wellness, and personal growth on your journey.",
      subscribers: 12300,
      isOnline: false,
      isFeatured: false
    },
    {
      name: "Zara",
      image: museZara,
      description: "Adventurous spirit with stories to tell and exciting virtual experiences to share.",
      subscribers: 9870,
      isOnline: true,
      isFeatured: false
    }
  ];

  const features = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Personal Conversations",
      description: "Engage in meaningful, personalized chats that adapt to your interests and mood."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Emotional Intelligence",
      description: "Our AI muses understand emotions and respond with empathy and genuine care."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Exclusive Content",
      description: "Access premium photos, videos, and personalized content created just for you."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Safe & Private",
      description: "Your conversations and interactions are completely secure and confidential."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <HeroSection />
      
      {/* Featured Muses Section */}
      <section className="container-luxury">
        <div className="text-center mb-12">
          <h2 className="heading-primary text-4xl md:text-5xl mb-6">
            Meet Our AI Muses
          </h2>
          <p className="text-luxury text-xl max-w-3xl mx-auto">
            Each muse has a unique personality, style, and expertise. 
            Find your perfect digital companion for meaningful connections.
          </p>
        </div>
        
        <div className="content-grid">
          {muses.map((muse, index) => (
            <MuseCard 
              key={index}
              name={muse.name}
              image={muse.image}
              description={muse.description}
              subscribers={muse.subscribers}
              isOnline={muse.isOnline}
              isFeatured={muse.isFeatured}
            />
          ))}
        </div>
      </section>
      
      {/* Features Section */}
      <section className="bg-secondary/30">
        <div className="container-luxury">
          <div className="text-center mb-12">
            <h2 className="heading-primary text-4xl md:text-5xl mb-6">
              The FUTURE Experience
            </h2>
            <p className="text-luxury text-xl max-w-3xl mx-auto">
              Discover what makes our platform the next evolution in digital companionship.
            </p>
          </div>
          
          <div className="content-grid">
            {features.map((feature, index) => (
              <div key={index} className="text-center group hover-lift">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 text-accent rounded-full mb-6 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="heading-secondary text-xl mb-4">{feature.title}</h3>
                <p className="text-luxury">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="container-luxury">
        <div className="bg-gradient-to-r from-luxury-beige to-luxury-pink/20 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50K+</div>
              <div className="text-luxury">Active Members</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">1M+</div>
              <div className="text-luxury">Conversations Daily</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">99%</div>
              <div className="text-luxury">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-luxury text-center">
          <h2 className="heading-primary text-4xl md:text-5xl mb-6 text-primary-foreground">
            Ready to Enter the FUTURE?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of users already experiencing the next generation of AI companionship.
            Your perfect digital muse awaits.
          </p>
          <button className="btn-primary bg-accent hover:bg-accent-hover text-lg px-8 py-4">
            Start Your Journey
          </button>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-secondary/20 border-t border-border">
        <div className="container-luxury">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="future-logo text-xl">FUTURE</h3>
              <p className="text-luxury text-sm mt-2">The next dimension of digital connection</p>
            </div>
            <div className="flex space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-accent transition-colors">Privacy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms</a>
              <a href="#" className="hover:text-accent transition-colors">Support</a>
              <a href="#" className="hover:text-accent transition-colors">About</a>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2024 FUTURE. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
