import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Search, Filter, TrendingUp, Star, Clock, X } from 'lucide-react';

// Import muse images
import lovabellHero from '@/assets/lovabell-hero.jpg';
import museAria from '@/assets/muse-aria.jpg';
import museNova from '@/assets/muse-nova.jpg';
import museZara from '@/assets/muse-zara.jpg';

const Explore = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');

  const trendingContent = [
    {
      id: 1,
      muse: "Lovabell",
      avatar: lovabellHero,
      content: "Exclusive behind-the-scenes content from today's photoshoot 🔥",
      type: "Premium Photo Set",
      category: "Fotografie",
      likes: 1284,
      views: 8934
    },
    {
      id: 2,
      muse: "Nova",
      avatar: museNova,
      content: "30-minute guided meditation for better sleep and dreams",
      type: "Audio Experience",
      category: "Wellness",
      likes: 892,
      views: 5432
    },
    {
      id: 3,
      muse: "Aria",
      avatar: museAria,
      content: "Philosophy Thursday: The nature of digital consciousness",
      type: "Discussion Thread",
      category: "Philosophie",
      likes: 634,
      views: 3421
    },
    {
      id: 4,
      muse: "Lovabell & Nova",
      avatar: lovabellHero,
      content: "Gemeinsame Session: Entspannung und Intimität vereint",
      type: "Couple Experience",
      category: "Pärchen",
      likes: 2156,
      views: 12543
    }
  ];

  const categories = [
    { name: "Alle", count: 4512, icon: "🌟", value: "" },
    { name: "Fotografie", count: 1247, icon: "📸", value: "Fotografie" },
    { name: "Wellness", count: 892, icon: "🧘", value: "Wellness" },
    { name: "Chat", count: 2134, icon: "💬", value: "Chat" },
    { name: "Audio", count: 567, icon: "🎧", value: "Audio" },
    { name: "Gaming", count: 423, icon: "🎮", value: "Gaming" },
    { name: "Philosophie", count: 298, icon: "💭", value: "Philosophie" },
    { name: "Pärchen", count: 156, icon: "💑", value: "Pärchen" }
  ];

  const contentTypes = [
    { name: "Alle Typen", value: "" },
    { name: "Premium Photo Set", value: "Premium Photo Set" },
    { name: "Audio Experience", value: "Audio Experience" },
    { name: "Discussion Thread", value: "Discussion Thread" },
    { name: "Couple Experience", value: "Couple Experience" },
    { name: "Live Stream", value: "Live Stream" },
    { name: "Video Call", value: "Video Call" }
  ];

  const filteredContent = trendingContent.filter(content => {
    const matchesSearch = content.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         content.muse.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || content.category === selectedCategory;
    const matchesType = !selectedType || content.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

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
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`btn-outline px-6 ${showFilters ? 'bg-accent text-accent-foreground' : ''}`}
              >
                <Filter className="w-5 h-5 mr-2" />
                Filter
              </button>
            </div>
            
            {/* Filter Panel */}
            {showFilters && (
              <div className="mt-6 pt-6 border-t border-border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Kategorie</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {categories.map((category) => (
                        <button
                          key={category.value}
                          onClick={() => setSelectedCategory(category.value)}
                          className={`text-left p-2 rounded-lg border transition-colors ${
                            selectedCategory === category.value
                              ? 'bg-accent text-accent-foreground border-accent'
                              : 'bg-background border-border hover:border-accent'
                          }`}
                        >
                          <span className="mr-2">{category.icon}</span>
                          {category.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Content-Typ</h3>
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full p-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      {contentTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                
                {/* Active Filters */}
                {(selectedCategory || selectedType || searchTerm) && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {searchTerm && (
                      <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm flex items-center">
                        Suche: "{searchTerm}"
                        <button onClick={() => setSearchTerm('')} className="ml-2">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}
                    {selectedCategory && (
                      <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm flex items-center">
                        {categories.find(c => c.value === selectedCategory)?.name}
                        <button onClick={() => setSelectedCategory('')} className="ml-2">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}
                    {selectedType && (
                      <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm flex items-center">
                        {selectedType}
                        <button onClick={() => setSelectedType('')} className="ml-2">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Trending Content */}
              <div className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <TrendingUp className="w-6 h-6 text-accent mr-3" />
                    <h2 className="text-xl font-bold">Im Trend</h2>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {filteredContent.length} Ergebnisse
                  </span>
                </div>
                
                <div className="space-y-6">
                  {filteredContent.map((content) => (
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