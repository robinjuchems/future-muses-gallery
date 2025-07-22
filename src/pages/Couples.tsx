import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

// Import existing images
import lovabellHero from '@/assets/lovabell-hero.jpg';
import museNova from '@/assets/muse-nova.jpg';
import museAria from '@/assets/muse-aria.jpg';
import museZara from '@/assets/muse-zara.jpg';
import manAlexander from '@/assets/man-alexander-v2.jpg';
import manMaximilian from '@/assets/man-maximilian-v2.jpg';
import manRyan from '@/assets/man-ryan-v2.jpg';
import manLuca from '@/assets/man-luca-v2.jpg';

const Couples = () => {
  const couples = [
    {
      id: 1,
      name: "Lovabell & Alexander",
      femaleAvatar: lovabellHero,
      maleAvatar: manAlexander,
      femaleName: "Lovabell",
      maleName: "Alexander",
      description: "Leidenschaftliche Intimität trifft auf geschäftlichen Erfolg. Erlebe die perfekte Balance zwischen Sinnlichkeit und Macht.",
      chemistry: "Explosive",
      specialty: "Business & Pleasure",
      followers: "342K",
      posts: 156,
      isSubscribed: false,
      subscriptionPrice: 49.99
    },
    {
      id: 2,
      name: "Nova & Maximilian",
      femaleAvatar: museNova,
      maleAvatar: manMaximilian,
      femaleName: "Nova",
      maleName: "Maximilian",
      description: "Wellness-Göttin und Fitness-Gott vereint. Transformiere Körper, Geist und Seele in perfekter Harmonie.",
      chemistry: "Transformativ",
      specialty: "Wellness & Fitness",
      followers: "298K",
      posts: 203,
      isSubscribed: true,
      subscriptionPrice: 44.99
    },
    {
      id: 3,
      name: "Aria & Luca",
      femaleAvatar: museAria,
      maleAvatar: manLuca,
      femaleName: "Aria",
      maleName: "Luca",
      description: "Philosophische Tiefe trifft auf künstlerische Seele. Erkunde die Mysterien des Lebens und der Liebe.",
      chemistry: "Intellektuell",
      specialty: "Philosophie & Kunst",
      followers: "187K",
      posts: 134,
      isSubscribed: false,
      subscriptionPrice: 39.99
    },
    {
      id: 4,
      name: "Zara & Ryan",
      femaleAvatar: museZara,
      maleAvatar: manRyan,
      femaleName: "Zara",
      maleName: "Ryan",
      description: "Cyberpunk-Prinzessin und Musiker-König. Kreiere digitale Symphonien in virtuellen Welten.",
      chemistry: "Kreativ",
      specialty: "Gaming & Musik",
      followers: "234K",
      posts: 178,
      isSubscribed: false,
      subscriptionPrice: 0
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="future-logo text-5xl mb-4">COUPLES</h1>
            <p className="text-muted-foreground text-lg">Erlebe die perfekte Chemie zwischen zwei Seelen</p>
          </div>

          {/* Couples Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {couples.map((couple, index) => (
              <div 
                key={couple.id} 
                className="group relative bg-gradient-to-br from-card to-secondary rounded-xl border border-border p-8 hover:border-accent transition-all duration-500 hover:shadow-glow hover:-translate-y-2"
                style={{
                  boxShadow: 'var(--shadow-card)',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {/* Status Badge */}
                {couple.isSubscribed && (
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full font-medium">
                    SUBSCRIBED
                  </div>
                )}
                
                <div className="text-center">
                  {/* Couple Avatars */}
                  <div className="relative mb-6 flex justify-center items-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent-hover rounded-full blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                      <img 
                        src={couple.femaleAvatar} 
                        alt={couple.femaleName}
                        className="relative w-20 h-20 rounded-full object-cover border-2 border-border group-hover:border-accent transition-colors duration-300 -mr-4 z-10"
                      />
                    </div>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent-hover rounded-full blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                      <img 
                        src={couple.maleAvatar} 
                        alt={couple.maleName}
                        className="relative w-20 h-20 rounded-full object-cover border-2 border-border group-hover:border-accent transition-colors duration-300 -ml-4 z-10"
                      />
                    </div>
                    
                    {/* Heart Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-accent text-accent-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold z-20">
                        💕
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 text-primary group-hover:text-accent transition-colors duration-300">{couple.name}</h3>
                  
                  {/* Chemistry Badge */}
                  <div className="mb-4">
                    <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-medium">
                      {couple.chemistry} Chemistry
                    </span>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{couple.description}</p>
                  
                  {/* Stats */}
                  <div className="flex justify-center space-x-8 mb-6">
                    <div className="text-center">
                      <div className="font-bold text-lg text-accent">{couple.followers}</div>
                      <div className="text-muted-foreground text-xs uppercase tracking-wider">Followers</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-lg text-accent">{couple.posts}</div>
                      <div className="text-muted-foreground text-xs uppercase tracking-wider">Sessions</div>
                    </div>
                  </div>
                  
                  {/* Specialty */}
                  <div className="mb-6">
                    <div className="text-sm text-muted-foreground">Specialty</div>
                    <div className="font-semibold text-accent">{couple.specialty}</div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="space-y-3">
                    {couple.isSubscribed ? (
                      <button className="w-full btn-outline">
                        <span className="mr-2">✓</span>
                        SUBSCRIBED
                      </button>
                    ) : (
                      <button className="w-full btn-primary group-hover:shadow-lg">
                        {couple.subscriptionPrice === 0 ? 'FREE COUPLE SESSION' : `SUBSCRIBE €${couple.subscriptionPrice}/month`}
                      </button>
                    )}
                    
                    <button className="w-full btn-outline text-sm hover:bg-accent hover:text-accent-foreground">
                      VIEW COUPLE PROFILE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Safe Space Section */}
          <div className="mt-16 bg-card rounded-xl border border-border p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-4">Ein sicherer Raum für alle</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Hier kannst du du selbst sein. Egal ob allein oder zu zweit - 
                entdecke neue Seiten an dir ohne Druck oder Bewertung.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Singles */}
              <div className="bg-background rounded-lg border border-border p-6">
                <h3 className="text-lg font-semibold mb-4">Für dich allein</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Nimm dir die Zeit, die du brauchst</li>
                  <li>• Entdecke deine Wünsche in deinem Tempo</li>
                  <li>• Keine Verpflichtungen, nur Möglichkeiten</li>
                  <li>• Probiere aus, was dich neugierig macht</li>
                </ul>
              </div>
              
              {/* Couples */}
              <div className="bg-background rounded-lg border border-border p-6">
                <h3 className="text-lg font-semibold mb-4">Gemeinsam entdecken</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Redet über eure Fantasien</li>
                  <li>• Probiert gemeinsam Neues aus</li>
                  <li>• Lernt euch von anderen Seiten kennen</li>
                  <li>• Stärkt eure Verbindung durch Offenheit</li>
                </ul>
              </div>
            </div>
            
            {/* What we offer */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-accent/20 rounded-lg mx-auto mb-3 flex items-center justify-center">
                  <span className="text-accent">🛡️</span>
                </div>
                <h4 className="font-medium mb-2">Privatsphäre</h4>
                <p className="text-xs text-muted-foreground">
                  Deine Gespräche bleiben vertraulich
                </p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-accent/20 rounded-lg mx-auto mb-3 flex items-center justify-center">
                  <span className="text-accent">🤝</span>
                </div>
                <h4 className="font-medium mb-2">Respekt</h4>
                <p className="text-xs text-muted-foreground">
                  Jeder wird so akzeptiert, wie er ist
                </p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-accent/20 rounded-lg mx-auto mb-3 flex items-center justify-center">
                  <span className="text-accent">💭</span>
                </div>
                <h4 className="font-medium mb-2">Fantasie</h4>
                <p className="text-xs text-muted-foreground">
                  Lass deine Gedanken frei fließen
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-4">
                "Jeder Mensch hat das Recht auf Verbindung, Fantasie und Respekt."
              </p>
              <button className="btn-primary px-6 py-2">
                Jetzt ausprobieren
              </button>
            </div>
          </div>
          
          {/* Simple Couple Info */}
          <div className="mt-8 bg-background rounded-xl border border-border p-6 text-center">
            <h3 className="text-lg font-semibold mb-3">Couple Experiences</h3>
            <p className="text-muted-foreground text-sm mb-4 max-w-2xl mx-auto">
              Zwei AI-Partner, die perfekt zusammenpassen. 
              Jedes Paar hat seinen eigenen Charakter und Stil.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-3 border border-border rounded-lg">
                <h4 className="font-medium text-sm mb-1">Verschiedene Persönlichkeiten</h4>
                <p className="text-xs text-muted-foreground">Finde das Paar, das zu dir passt</p>
              </div>
              <div className="p-3 border border-border rounded-lg">
                <h4 className="font-medium text-sm mb-1">Einzigartige Gespräche</h4>
                <p className="text-xs text-muted-foreground">Erlebe Dynamiken zwischen zwei Charakteren</p>
              </div>
              <div className="p-3 border border-border rounded-lg">
                <h4 className="font-medium text-sm mb-1">Dein Tempo</h4>
                <p className="text-xs text-muted-foreground">Du bestimmst, wie weit es geht</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Couples;