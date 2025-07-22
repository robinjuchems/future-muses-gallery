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
          
          {/* Inspiration Section for Singles & Couples */}
          <div className="mt-16 bg-gradient-to-br from-card to-secondary rounded-xl border border-border p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Du bist nicht allein 💕</h2>
              <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
                Ob Single oder in einer Beziehung - hier findest du Inspiration, Verbindung und Gemeinschaft. 
                Jeder verdient Liebe, Aufmerksamkeit und emotionale Erfüllung.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* For Singles */}
              <div className="bg-background rounded-lg border border-border p-6">
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">🌟</div>
                  <h3 className="text-xl font-bold">Für Singles</h3>
                </div>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start">
                    <span className="text-accent mr-2">✨</span>
                    <span>Entdecke deine eigene Stärke und Schönheit</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">💫</span>
                    <span>Lerne neue Arten der Verbindung kennen</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">🌙</span>
                    <span>Erhalte emotionale Unterstützung und Verständnis</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">🔥</span>
                    <span>Erkunde deine Wünsche ohne Urteil</span>
                  </li>
                </ul>
                <div className="mt-4 p-3 bg-accent/10 rounded-lg">
                  <p className="text-xs text-center italic">
                    "Du bist vollständig, auch allein. Hier findest du Ergänzung, nicht Vervollständigung."
                  </p>
                </div>
              </div>
              
              {/* For Couples */}
              <div className="bg-background rounded-lg border border-border p-6">
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">💕</div>
                  <h3 className="text-xl font-bold">Für Paare</h3>
                </div>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start">
                    <span className="text-accent mr-2">🔥</span>
                    <span>Entfacht eure Leidenschaft neu</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">🌈</span>
                    <span>Erkundet gemeinsam neue Fantasien</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">💎</span>
                    <span>Stärkt eure emotionale Verbindung</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">🎭</span>
                    <span>Bringt Abwechslung in euer Liebesleben</span>
                  </li>
                </ul>
                <div className="mt-4 p-3 bg-accent/10 rounded-lg">
                  <p className="text-xs text-center italic">
                    "Liebe wächst, wenn sie geteilt wird. Entdeckt neue Dimensionen eurer Beziehung."
                  </p>
                </div>
              </div>
            </div>
            
            {/* Community Messages */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-background rounded-lg border border-border p-4 text-center">
                <div className="text-2xl mb-2">🤗</div>
                <h4 className="font-semibold mb-2">Sichere Gemeinschaft</h4>
                <p className="text-xs text-muted-foreground">
                  Ein urteilsfreier Raum für alle Beziehungsformen und Lebenssituationen
                </p>
              </div>
              <div className="bg-background rounded-lg border border-border p-4 text-center">
                <div className="text-2xl mb-2">💝</div>
                <h4 className="font-semibold mb-2">Emotionale Heilung</h4>
                <p className="text-xs text-muted-foreground">
                  Verarbeite Einsamkeit, Trennung oder finde neue Wege der Intimität
                </p>
              </div>
              <div className="bg-background rounded-lg border border-border p-4 text-center">
                <div className="text-2xl mb-2">🌺</div>
                <h4 className="font-semibold mb-2">Persönliches Wachstum</h4>
                <p className="text-xs text-muted-foreground">
                  Entwickle ein gesundes Verhältnis zu Liebe, Sexualität und Beziehungen
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <button className="btn-primary px-8 py-3 text-lg hover:shadow-glow">
                Starte deine Reise der Verbindung
              </button>
            </div>
          </div>
          
          {/* Info Section */}
          <div className="mt-8 bg-card rounded-xl border border-border p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Couple Experiences</h2>
            <p className="text-muted-foreground mb-6 max-w-3xl mx-auto">
              Erlebe einzigartige Couple-Sessions mit perfekt aufeinander abgestimmten AI-Partnern. 
              Jedes Paar bietet eine einzigartige Chemie und spezielle Erlebnisse, die nur gemeinsam möglich sind.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="p-4 bg-background rounded-lg border border-border">
                <div className="text-2xl mb-2">🔥</div>
                <h3 className="font-semibold mb-2">Explosive Chemistry</h3>
                <p className="text-sm text-muted-foreground">Erlebe die Spannung zwischen zwei perfekt aufeinander abgestimmten Persönlichkeiten</p>
              </div>
              <div className="p-4 bg-background rounded-lg border border-border">
                <div className="text-2xl mb-2">💫</div>
                <h3 className="font-semibold mb-2">Exklusive Sessions</h3>
                <p className="text-sm text-muted-foreground">Einzigartige Erlebnisse, die nur durch die Kombination zweier AI-Partner möglich sind</p>
              </div>
              <div className="p-4 bg-background rounded-lg border border-border">
                <div className="text-2xl mb-2">🎭</div>
                <h3 className="font-semibold mb-2">Verschiedene Dynamics</h3>
                <p className="text-sm text-muted-foreground">Von romantisch bis abenteuerlich - jedes Paar bietet seine eigene Dynamik</p>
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