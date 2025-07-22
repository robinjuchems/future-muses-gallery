import Navigation from '@/components/Navigation';
import MuseCard from '@/components/MuseCard';
import Footer from '@/components/Footer';

// Import muse images
import museAria from '@/assets/muse-aria.jpg';
import museNova from '@/assets/muse-nova.jpg';
import museZara from '@/assets/muse-zara.jpg';
import lovabellHero from '@/assets/lovabell-hero.jpg';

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
            {muses.map((muse) => (
              <div key={muse.id} className="bg-card rounded-xl border border-border p-6 hover:border-accent transition-colors">
                <div className="text-center">
                  <img 
                    src={muse.avatar} 
                    alt={muse.name}
                    className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
                  />
                  <h3 className="text-xl font-bold mb-2">{muse.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{muse.description}</p>
                  
                  <div className="flex justify-center space-x-6 mb-4 text-sm">
                    <div className="text-center">
                      <div className="font-bold text-accent">{muse.followers}</div>
                      <div className="text-muted-foreground">Follower</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-accent">{muse.posts}</div>
                      <div className="text-muted-foreground">Posts</div>
                    </div>
                  </div>
                  
                  {muse.isSubscribed ? (
                    <button className="w-full btn-outline mb-2">
                      Abonniert ✓
                    </button>
                  ) : (
                    <button className="w-full btn-primary mb-2">
                      Abonnieren €{muse.subscriptionPrice}/Monat
                    </button>
                  )}
                  
                  <button className="w-full btn-outline text-sm">
                    Profil anzeigen
                  </button>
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