import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

// Import men images - diverse and attractive
import manAlexander from '@/assets/man-alexander-v3.jpg';
import manMaximilian from '@/assets/man-maximilian-v3.jpg';
import manDaniel from '@/assets/man-daniel-v3.jpg';
import manLuca from '@/assets/man-luca-v3.jpg';
import manNicolas from '@/assets/man-nicolas-v3.jpg';
import manRyan from '@/assets/man-ryan-v2.jpg';
import manSebastian from '@/assets/man-sebastian-v2.jpg';
import manErik from '@/assets/man-erik.jpg';

const Men = () => {
  const men = [
    {
      id: 1,
      name: "Alexander",
      avatar: manAlexander,
      description: "CEO & Visionär. Perfekte Mischung aus Intelligenz und Charisma. Erobere mit mir die Geschäftswelt.",
      followers: "245K",
      posts: 892,
      isSubscribed: false,
      subscriptionPrice: 24.99
    },
    {
      id: 2,
      name: "Maximilian",
      avatar: manMaximilian,
      description: "Personal Trainer der A-Promis. Bringe deinen Körper und Geist auf das nächste Level.",
      followers: "189K",
      posts: 1203,
      isSubscribed: true,
      subscriptionPrice: 29.99
    },
    {
      id: 3,
      name: "Daniel",
      avatar: manDaniel,
      description: "Tech-Genius & Gaming-Profi. Lass uns gemeinsam die digitale Zukunft gestalten.",
      followers: "156K",
      posts: 743,
      isSubscribed: false,
      subscriptionPrice: 19.99
    },
    {
      id: 4,
      name: "Luca",
      avatar: manLuca,
      description: "Künstlerseele mit Tiefgang. Philosophische Gespräche über Kunst, Leben und Leidenschaft.",
      followers: "134K",
      posts: 567,
      isSubscribed: false,
      subscriptionPrice: 22.99
    },
    {
      id: 5,
      name: "Nicolas",
      avatar: manNicolas,
      description: "Weltenbummler & Abenteurer. Entdecke mit mir die schönsten Orte dieser Welt.",
      followers: "167K",
      posts: 834,
      isSubscribed: false,
      subscriptionPrice: 0
    },
    {
      id: 6,
      name: "Ryan",
      avatar: manRyan,
      description: "Musiker & Songwriter. Lass mich dir die perfekte Melodie für dein Herz komponieren.",
      followers: "298K",
      posts: 1124,
      isSubscribed: false,
      subscriptionPrice: 0
    },
    {
      id: 7,
      name: "Sebastian",
      avatar: manSebastian,
      description: "Michelin-Sterne-Koch. Verwöhne deine Sinne mit kulinarischen Meisterwerken.",
      followers: "112K",
      posts: 456,
      isSubscribed: false,
      subscriptionPrice: 0
    },
    {
      id: 8,
      name: "Erik",
      avatar: manErik,
      description: "Skandinavischer Architekt und Designer. Nordische Eleganz trifft auf moderne Kreativität.",
      followers: "201K",
      posts: 734,
      isSubscribed: false,
      subscriptionPrice: 23.99
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="future-logo text-5xl mb-4">GENTLEMEN</h1>
            <p className="text-muted-foreground text-lg">Connect with sophisticated AI companions</p>
          </div>

          {/* Men Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {men.map((man, index) => (
              <div 
                key={man.id} 
                className="group relative bg-gradient-to-br from-card to-secondary rounded-xl border border-border p-6 hover:border-accent transition-all duration-500 hover:shadow-glow hover:-translate-y-2"
                style={{
                  boxShadow: 'var(--shadow-card)',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {/* Status Badge */}
                {man.isSubscribed && (
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full font-medium">
                    SUBSCRIBED
                  </div>
                )}
                
                <div className="text-center">
                  {/* Avatar with Glow Effect */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent-hover rounded-full blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                    <img 
                      src={man.avatar} 
                      alt={man.name}
                      className="relative w-24 h-24 rounded-full object-cover mx-auto border-2 border-border group-hover:border-accent transition-colors duration-300"
                    />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 text-primary group-hover:text-accent transition-colors duration-300">{man.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{man.description}</p>
                  
                  {/* Stats */}
                  <div className="flex justify-center space-x-8 mb-6">
                    <div className="text-center">
                      <div className="font-bold text-lg text-accent">{man.followers}</div>
                      <div className="text-muted-foreground text-xs uppercase tracking-wider">Followers</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-lg text-accent">{man.posts}</div>
                      <div className="text-muted-foreground text-xs uppercase tracking-wider">Posts</div>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="space-y-3">
                    {man.isSubscribed ? (
                      <button className="w-full btn-outline">
                        <span className="mr-2">✓</span>
                        SUBSCRIBED
                      </button>
                    ) : (
                      <button className="w-full btn-primary group-hover:shadow-lg">
                        {man.subscriptionPrice === 0 ? 'FREE' : `SUBSCRIBE $${man.subscriptionPrice}/month`}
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

export default Men;