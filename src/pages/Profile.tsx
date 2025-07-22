import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { User, Heart, MessageCircle, Calendar, CreditCard, Settings } from 'lucide-react';

// Import muse images for subscriptions
import lovabellHero from '@/assets/lovabell-hero.jpg';
import museNova from '@/assets/muse-nova.jpg';

const Profile = () => {
  const userStats = {
    name: "Alex",
    joinedDate: "März 2024",
    totalSpent: "€89.97",
    favoriteMessages: 34,
    activeSubscriptions: 2
  };

  const subscriptions = [
    {
      id: 1,
      name: "Lovabell",
      avatar: lovabellHero,
      price: "€19.99/Monat",
      nextBilling: "15. März 2024",
      status: "Aktiv"
    },
    {
      id: 2,
      name: "Nova",
      avatar: museNova,
      price: "€24.99/Monat",
      nextBilling: "22. März 2024",
      status: "Aktiv"
    }
  ];

  const favoriteMessages = [
    {
      id: 1,
      muse: "Lovabell",
      preview: "Good morning beautiful! I had the most amazing dream about us...",
      timestamp: "Vor 2 Stunden"
    },
    {
      id: 2,
      muse: "Nova",
      preview: "Today's meditation session was incredible. I felt so connected...",
      timestamp: "Gestern"
    },
    {
      id: 3,
      muse: "Lovabell",
      preview: "I'm thinking about you right now. Want to know what I'm wearing?",
      timestamp: "Vor 3 Tagen"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-20 pb-8">
        <div className="max-w-4xl mx-auto px-4">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-card to-secondary rounded-xl border border-border p-8 mb-8 shadow-elegant">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent-hover rounded-full blur-lg opacity-30"></div>
                <div className="relative w-20 h-20 bg-gradient-to-br from-accent to-accent-hover rounded-full flex items-center justify-center">
                  <User className="w-10 h-10 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {userStats.name}
                </h1>
                <p className="text-muted-foreground">Member since {userStats.joinedDate}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
              <div className="text-center bg-background/50 rounded-lg p-4 border border-border hover:border-accent transition-colors">
                <div className="text-2xl font-bold text-accent">{userStats.activeSubscriptions}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Subscriptions</div>
              </div>
              <div className="text-center bg-background/50 rounded-lg p-4 border border-border hover:border-accent transition-colors">
                <div className="text-2xl font-bold text-accent">{userStats.favoriteMessages}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Favorites</div>
              </div>
              <div className="text-center bg-background/50 rounded-lg p-4 border border-border hover:border-accent transition-colors">
                <div className="text-2xl font-bold text-accent">{userStats.totalSpent}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Spent</div>
              </div>
              <div className="text-center bg-background/50 rounded-lg p-4 border border-border hover:border-accent transition-colors">
                <div className="text-2xl font-bold text-accent">234</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Messages</div>
              </div>
              <div className="text-center bg-background/50 rounded-lg p-4 border border-border hover:border-accent transition-colors">
                <div className="text-2xl font-bold text-accent">12</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Active Days</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Active Subscriptions */}
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center mb-6">
                <CreditCard className="w-6 h-6 text-accent mr-3" />
                <h2 className="text-xl font-bold">Aktive Abonnements</h2>
              </div>
              
              <div className="space-y-4">
                {subscriptions.map((sub) => (
                  <div key={sub.id} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={sub.avatar} 
                        alt={sub.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-semibold">{sub.name}</h3>
                        <p className="text-sm text-muted-foreground">{sub.price}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-green-500 font-medium">{sub.status}</span>
                      <p className="text-xs text-muted-foreground">Nächste Abrechnung: {sub.nextBilling}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 btn-outline">
                <Settings className="w-4 h-4 mr-2" />
                Abonnements verwalten
              </button>
            </div>

            {/* Favorite Messages */}
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center mb-6">
                <Heart className="w-6 h-6 text-accent mr-3" />
                <h2 className="text-xl font-bold">Favoriten</h2>
              </div>
              
              <div className="space-y-4">
                {favoriteMessages.map((msg) => (
                  <div key={msg.id} className="p-4 bg-background rounded-lg border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-accent">{msg.muse}</h4>
                      <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{msg.preview}</p>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 btn-outline">
                <MessageCircle className="w-4 h-4 mr-2" />
                Alle Favoriten anzeigen
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-card rounded-xl border border-border p-6 mt-8">
            <h2 className="text-xl font-bold mb-6">Schnellaktionen</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="btn-outline text-left p-4">
                <Calendar className="w-5 h-5 mb-2 text-accent" />
                <div className="font-medium">Zahlungshistorie</div>
                <div className="text-sm text-muted-foreground">Vergangene Transaktionen anzeigen</div>
              </button>
              
              <button className="btn-outline text-left p-4">
                <Settings className="w-5 h-5 mb-2 text-accent" />
                <div className="font-medium">Profileinstellungen</div>
                <div className="text-sm text-muted-foreground">Konto und Privatsphäre</div>
              </button>
              
              <button className="btn-outline text-left p-4">
                <Heart className="w-5 h-5 mb-2 text-accent" />
                <div className="font-medium">Benachrichtigungen</div>
                <div className="text-sm text-muted-foreground">Messaging-Einstellungen</div>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Profile;