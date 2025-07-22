import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Search, Filter, TrendingUp, Star, Clock } from 'lucide-react';

// Import muse images
import lovabellHero from '@/assets/lovabell-hero.jpg';
import museAria from '@/assets/muse-aria.jpg';
import museNova from '@/assets/muse-nova.jpg';
import museZara from '@/assets/muse-zara.jpg';

const Explore = () => {
  const trendingContent = [
    {
      id: 1,
      muse: "Lovabell",
      avatar: lovabellHero,
      content: "Exclusive behind-the-scenes content from today's photoshoot 🔥",
      type: "Premium Photo Set",
      likes: 1284,
      views: 8934
    },
    {
      id: 2,
      muse: "Nova",
      avatar: museNova,
      content: "30-minute guided meditation for better sleep and dreams",
      type: "Audio Experience",
      likes: 892,
      views: 5432
    },
    {
      id: 3,
      muse: "Aria",
      avatar: museAria,
      content: "Philosophy Thursday: The nature of digital consciousness",
      type: "Discussion Thread",
      likes: 634,
      views: 3421
    }
  ];

  const categories = [
    { name: "Fotografie", count: 1247, icon: "📸" },
    { name: "Wellness", count: 892, icon: "🧘" },
    { name: "Chat", count: 2134, icon: "💬" },
    { name: "Audio", count: 567, icon: "🎧" },
    { name: "Gaming", count: 423, icon: "🎮" },
    { name: "Philosophie", count: 298, icon: "💭" }
  ];

  const featuredMuses = [
    {
      name: "Lovabell",
      avatar: lovabellHero,
      specialty: "Intimität & Leidenschaft",
      rating: 4.9,
      isNew: false
    },
    {
      name: "Nova",
      avatar: museNova,
      specialty: "Wellness & Meditation",
      rating: 4.8,
      isNew: false
    },
    {
      name: "Aria",
      avatar: museAria,
      specialty: "Philosophie & Deep Talk",
      rating: 4.7,
      isNew: true
    },
    {
      name: "Zara",
      avatar: museZara,
      specialty: "Gaming & Abenteuer",
      rating: 4.6,
      isNew: true
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="future-logo text-5xl mb-4">EXPLORE</h1>
            <p className="text-muted-foreground text-lg">Entdecke neue Inhalte und Muses</p>
          </div>

          {/* Search and Filter */}
          <div className="bg-card rounded-xl border border-border p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Nach Muses oder Inhalten suchen..."
                  className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <button className="btn-outline px-6">
                <Filter className="w-5 h-5 mr-2" />
                Filter
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Trending Content */}
              <div className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center mb-6">
                  <TrendingUp className="w-6 h-6 text-accent mr-3" />
                  <h2 className="text-xl font-bold">Im Trend</h2>
                </div>
                
                <div className="space-y-6">
                  {trendingContent.map((content) => (
                    <div key={content.id} className="flex items-start space-x-4 p-4 bg-background rounded-lg border border-border hover:border-accent transition-colors cursor-pointer">
                      <img 
                        src={content.avatar} 
                        alt={content.muse}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-semibold text-accent">{content.muse}</h3>
                          <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded-full">
                            {content.type}
                          </span>
                        </div>
                        <p className="text-sm mb-3">{content.content}</p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <span>❤️ {content.likes}</span>
                          <span>👁️ {content.views}</span>
                          <span>🔥 Trending</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Muses */}
              <div className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center mb-6">
                  <Star className="w-6 h-6 text-accent mr-3" />
                  <h2 className="text-xl font-bold">Beliebte Muses</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {featuredMuses.map((muse, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 bg-background rounded-lg border border-border hover:border-accent transition-colors cursor-pointer">
                      <div className="relative">
                        <img 
                          src={muse.avatar} 
                          alt={muse.name}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                        {muse.isNew && (
                          <span className="absolute -top-1 -right-1 bg-accent text-white text-xs px-1.5 py-0.5 rounded-full">
                            NEU
                          </span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{muse.name}</h3>
                        <p className="text-sm text-muted-foreground">{muse.specialty}</p>
                        <div className="flex items-center mt-1">
                          <Star className="w-4 h-4 text-yellow-500 mr-1" />
                          <span className="text-sm">{muse.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Categories */}
              <div className="bg-card rounded-xl border border-border p-6">
                <h2 className="text-xl font-bold mb-6">Kategorien</h2>
                
                <div className="space-y-3">
                  {categories.map((category, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border hover:border-accent transition-colors cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{category.icon}</span>
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{category.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center mb-6">
                  <Clock className="w-6 h-6 text-accent mr-3" />
                  <h2 className="text-xl font-bold">Kürzliche Aktivität</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="text-sm">
                    <div className="font-medium">Lovabell</div>
                    <div className="text-muted-foreground">hat neuen Content gepostet</div>
                    <div className="text-xs text-muted-foreground mt-1">vor 2 Stunden</div>
                  </div>
                  <div className="text-sm">
                    <div className="font-medium">Nova</div>
                    <div className="text-muted-foreground">startet Live-Meditation</div>
                    <div className="text-xs text-muted-foreground mt-1">vor 4 Stunden</div>
                  </div>
                  <div className="text-sm">
                    <div className="font-medium">Aria</div>
                    <div className="text-muted-foreground">neues Diskussionsthema</div>
                    <div className="text-xs text-muted-foreground mt-1">vor 6 Stunden</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Explore;