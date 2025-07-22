import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

// Import muse images - diverse and attractive
import museAria from '@/assets/muse-aria-v2.jpg';
import museNova from '@/assets/muse-nova-v2.jpg';
import museZara from '@/assets/muse-zara-v2.jpg';
import lovabellHero from '@/assets/lovabell-hero.jpg';
import museLuna from '@/assets/muse-luna-v2.jpg';
import museElena from '@/assets/muse-elena-v2.jpg';
import museRuby from '@/assets/muse-ruby.jpg';
import museSophia from '@/assets/muse-sophia.jpg';
import museAmara from '@/assets/muse-amara.jpg';
import musePriya from '@/assets/muse-priya.jpg';

const Muses = () => {
  const muses = [
    {
      id: 1,
      name: "Lovabell",
      avatar: lovabellHero,
      description: "Your passionate companion for intimate conversations and exclusive content.",
      followers: "125K",
      posts: 847,
      isSubscribed: true,
      subscriptionPrice: 19.99
    },
    {
      id: 2,
      name: "Aria",
      avatar: museAria,
      description: "Philosophy meets sensuality. Deep conversations and mindful connections.",
      followers: "89K",
      posts: 623,
      isSubscribed: false,
      subscriptionPrice: 15.99
    },
    {
      id: 3,
      name: "Nova",
      avatar: museNova,
      description: "Wellness guru and meditation expert. Transform your mind and body.",
      followers: "156K",
      posts: 1203,
      isSubscribed: true,
      subscriptionPrice: 24.99
    },
    {
      id: 4,
      name: "Zara",
      avatar: museZara,
      description: "Cyberpunk adventurer exploring virtual worlds and digital mysteries.",
      followers: "78K",
      posts: 456,
      isSubscribed: false,
      subscriptionPrice: 12.99
    },
    {
      id: 5,
      name: "Luna",
      avatar: museLuna,
      description: "Tech goddess and gaming enthusiast. Join me in digital adventures.",
      followers: "92K",
      posts: 721,
      isSubscribed: false,
      subscriptionPrice: 0
    },
    {
      id: 6,
      name: "Elena",
      avatar: museElena,
      description: "Artist and creative soul. Inspiring conversations about art and life.",
      followers: "104K",
      posts: 589,
      isSubscribed: false,
      subscriptionPrice: 0
    },
    {
      id: 7,
      name: "Ruby",
      avatar: museRuby,
      description: "Fitness coach and lifestyle mentor. Transform your body and mind.",
      followers: "67K",
      posts: 334,
      isSubscribed: false,
      subscriptionPrice: 0
    },
    {
      id: 8,
      name: "Sophia",
      avatar: museSophia,
      description: "Kurvige Schönheit mit Selbstbewusstsein. Körperpositivität und echte Weiblichkeit.",
      followers: "118K",
      posts: 612,
      isSubscribed: false,
      subscriptionPrice: 18.99
    },
    {
      id: 9,
      name: "Amara",
      avatar: museAmara,
      description: "Elegante Schönheit mit natürlicher Ausstrahlung. Authentische Gespräche und Stil.",
      followers: "143K",
      posts: 789,
      isSubscribed: false,
      subscriptionPrice: 21.99
    },
    {
      id: 10,
      name: "Priya",
      avatar: musePriya,
      description: "Spirituelle Schönheit mit Weisheit des Ostens. Meditation, Yoga und tiefe Verbindung.",
      followers: "167K",
      posts: 892,
      isSubscribed: false,
      subscriptionPrice: 19.99
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="future-logo text-5xl mb-4">MUSES</h1>
            <p className="text-muted-foreground text-lg">Find your creative inspiration with AI Muses</p>
          </div>

          {/* Muses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {muses.map((muse, index) => (
              <div 
                key={muse.id} 
                className="group relative bg-gradient-to-br from-card to-secondary rounded-xl border border-border p-6 hover:border-accent transition-all duration-500 hover:shadow-glow hover:-translate-y-2"
                style={{
                  boxShadow: 'var(--shadow-card)',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {/* Status Badge */}
                {muse.isSubscribed && (
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full font-medium">
                    SUBSCRIBED
                  </div>
                )}
                
                <div className="text-center">
                  {/* Avatar with Glow Effect */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent-hover rounded-full blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                    <img 
                      src={muse.avatar} 
                      alt={muse.name}
                      className="relative w-24 h-24 rounded-full object-cover mx-auto border-2 border-border group-hover:border-accent transition-colors duration-300"
                    />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 text-primary group-hover:text-accent transition-colors duration-300">{muse.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{muse.description}</p>
                  
                  {/* Stats */}
                  <div className="flex justify-center space-x-8 mb-6">
                    <div className="text-center">
                      <div className="font-bold text-lg text-accent">{muse.followers}</div>
                      <div className="text-muted-foreground text-xs uppercase tracking-wider">Followers</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-lg text-accent">{muse.posts}</div>
                      <div className="text-muted-foreground text-xs uppercase tracking-wider">Posts</div>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="space-y-3">
                    {muse.isSubscribed ? (
                      <button className="w-full btn-outline">
                        <span className="mr-2">✓</span>
                        SUBSCRIBED
                      </button>
                    ) : (
                      <button className="w-full btn-primary group-hover:shadow-lg">
                        {muse.subscriptionPrice === 0 ? 'FREE' : `SUBSCRIBE $${muse.subscriptionPrice}/month`}
                      </button>
                    )}
                    
                    <button className="w-full btn-outline text-sm hover:bg-accent hover:text-accent-foreground">
                      VIEW PROFILE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Muses;