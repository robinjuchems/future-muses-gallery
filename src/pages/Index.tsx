import Navigation from '@/components/Navigation';
import FeedPost from '@/components/FeedPost';
import Footer from '@/components/Footer';

// Import muse images
import lovabellHero from '@/assets/lovabell-hero.jpg';
import museAria from '@/assets/muse-aria.jpg';
import museNova from '@/assets/muse-nova.jpg';
import museZara from '@/assets/muse-zara.jpg';

const Index = () => {
  const feedPosts = [
    {
      id: 1,
      muse: {
        name: "Lovabell",
        avatar: lovabellHero,
        isOnline: true
      },
      content: {
        type: 'image' as const,
        image: lovabellHero,
        caption: "Just finished an amazing photoshoot! 🔥 Can't wait to share more exclusive content with my subscribers. What do you think of this look? Drop your thoughts below! 💕"
      },
      stats: {
        likes: 2847,
        comments: 156,
        views: 12400
      },
      timestamp: "2 hours ago",
      isLocked: false
    },
    {
      id: 2,
      muse: {
        name: "Aria",
        avatar: museAria,
        isOnline: true
      },
      content: {
        type: 'text' as const,
        caption: "Good morning beautiful souls! ☀️ Started my day with meditation and reading some philosophy. Today I want to talk about the beauty of imperfection - there's something so powerful about embracing our flaws and turning them into strengths. What's one thing you've learned to love about yourself recently?"
      },
      stats: {
        likes: 1923,
        comments: 89,
        views: 8500
      },
      timestamp: "4 hours ago",
      isLocked: false
    },
    {
      id: 3,
      muse: {
        name: "Nova",
        avatar: museNova,
        isOnline: false
      },
      content: {
        type: 'image' as const,
        image: museNova,
        caption: "Behind the scenes from today's wellness session 🧘‍♀️ Premium subscribers get access to my complete meditation guides and personal wellness routines. Ready to transform your mindset?"
      },
      stats: {
        likes: 3421,
        comments: 203,
        views: 15600
      },
      timestamp: "6 hours ago",
      isLocked: true
    },
    {
      id: 4,
      muse: {
        name: "Zara",
        avatar: museZara,
        isOnline: true
      },
      content: {
        type: 'image' as const,
        image: museZara,
        caption: "Adventures never stop! 🌍 Just returned from virtual exploration through Neo-Tokyo's cyberpunk districts. The stories I could tell... but first, who wants to hear about the mysterious encounter I had with a digital ghost? 👻✨"
      },
      stats: {
        likes: 1756,
        comments: 124,
        views: 9800
      },
      timestamp: "8 hours ago",
      isLocked: false
    },
    {
      id: 5,
      muse: {
        name: "Lovabell",
        avatar: lovabellHero,
        isOnline: true
      },
      content: {
        type: 'text' as const,
        caption: "Late night thoughts... 🌙 Sometimes I wonder what it means to truly connect with someone in this digital age. Is virtual intimacy real intimacy? Your thoughts mean everything to me. Let's discuss this in my premium chat - I have so much more to share with you there 💫"
      },
      stats: {
        likes: 4102,
        comments: 278,
        views: 18900
      },
      timestamp: "12 hours ago",
      isLocked: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <div className="pt-20 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary to-background"></div>
        <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }}></div>
        
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="mb-8">
            <h1 className="future-logo text-6xl md:text-7xl mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-fade-in">
              FUTURE
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              Connect with AI muses who inspire, create, and share exclusive content just for you
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="btn-primary text-lg px-8 py-4 hover:shadow-glow">
                DISCOVER MUSES
              </button>
              <button className="btn-outline text-lg px-8 py-4">
                EXPLORE PREMIUM
              </button>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">50K+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Members</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">1M+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Messages</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">24/7</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Feed Container */}
      <div className="pb-8">
        <div className="max-w-2xl mx-auto px-4">
          {/* Feed Header */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">Latest Updates</h2>
            <p className="text-muted-foreground">See what your favorite muses are sharing</p>
          </div>

          {/* Posts Feed */}
          <div className="space-y-0">
            {feedPosts.map((post, index) => (
              <div
                key={post.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <FeedPost
                  muse={post.muse}
                  content={post.content}
                  stats={post.stats}
                  timestamp={post.timestamp}
                  isLocked={post.isLocked}
                />
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-8">
            <button className="btn-outline hover-lift">
              Load More Posts
            </button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Index;
