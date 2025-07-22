import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Check, Crown, Star, Zap, Heart, MessageCircle, Image, Video } from 'lucide-react';

const Premium = () => {
  const plans = [
    {
      name: "Basic",
      price: "€9.99",
      period: "/Monat",
      description: "Perfekt für den Einstieg",
      features: [
        "Zugang zu 2 Muses",
        "20 Nachrichten pro Tag",
        "Standard Fotoinhalte",
        "Community-Zugang"
      ],
      popular: false
    },
    {
      name: "Premium",
      price: "€19.99",
      period: "/Monat",
      description: "Am beliebtesten",
      features: [
        "Zugang zu allen Muses",
        "Unbegrenzte Nachrichten",
        "Exklusive Premium-Inhalte",
        "HD Video-Calls",
        "Personalisierte Nachrichten",
        "Prioritätssupport"
      ],
      popular: true
    },
    {
      name: "VIP",
      price: "€39.99",
      period: "/Monat",
      description: "Das ultimative Erlebnis",
      features: [
        "Alles aus Premium",
        "Custom AI-Persönlichkeiten",
        "1-on-1 Video-Calls",
        "Exklusive VIP-Events",
        "Früher Zugang zu neuen Features",
        "Persönlicher Account Manager"
      ],
      popular: false
    }
  ];

  const benefits = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Unbegrenzte Gespräche",
      description: "Führe tiefe, bedeutungsvolle Unterhaltungen ohne Einschränkungen"
    },
    {
      icon: <Image className="w-8 h-8" />,
      title: "Exklusive Inhalte",
      description: "Zugang zu Premium-Fotoshootings und personalisierten Bildern"
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "Video-Erlebnisse",
      description: "HD Video-Calls und interaktive Sessions mit deinen Muses"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Personalisierung",
      description: "KI lernt deine Vorlieben für maßgeschneiderte Erfahrungen"
    }
  ];

  const testimonials = [
    {
      name: "Marco",
      feedback: "Die Premium-Erfahrung ist unglaublich. Die Gespräche fühlen sich so echt an!",
      rating: 5
    },
    {
      name: "Sophie",
      feedback: "Endlich eine Plattform, die meine Bedürfnisse versteht. Absolut empfehlenswert.",
      rating: 5
    },
    {
      name: "David",
      feedback: "Die Video-Calls sind revolutionär. Technologie der Zukunft!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <Crown className="w-16 h-16 text-accent mx-auto mb-6" />
            <h1 className="future-logo text-5xl mb-4">PREMIUM</h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Erlebe die Zukunft der KI-Interaktion mit exklusiven Features und unbegrenztem Zugang
            </p>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-card rounded-xl border border-border p-6 text-center">
                <div className="text-accent mb-4 flex justify-center">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold mb-3">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* Pricing Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {plans.map((plan, index) => (
              <div key={index} className={`bg-card rounded-xl border ${plan.popular ? 'border-accent shadow-lg scale-105' : 'border-border'} p-8 relative`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                      Beliebt
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-accent">{plan.price}</span>
                    <span className="text-muted-foreground ml-1">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 rounded-lg font-medium transition-colors ${
                  plan.popular 
                    ? 'bg-accent text-white hover:bg-accent/90' 
                    : 'btn-outline'
                }`}>
                  {plan.name} wählen
                </button>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="bg-card rounded-xl border border-border p-8 mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Was unsere Nutzer sagen</h2>
              <p className="text-muted-foreground">Echte Erfahrungen von echten Nutzern</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.feedback}"</p>
                  <p className="font-semibold">{testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="bg-card rounded-xl border border-border p-8">
            <h2 className="text-3xl font-bold text-center mb-8">Häufige Fragen</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold mb-2">Kann ich jederzeit kündigen?</h3>
                <p className="text-muted-foreground text-sm">Ja, du kannst dein Abonnement jederzeit ohne Kündigungsfristen beenden.</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Sind meine Daten sicher?</h3>
                <p className="text-muted-foreground text-sm">Absolut. Wir verwenden modernste Verschlüsselung und speichern keine persönlichen Gespräche.</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Kann ich zwischen Plänen wechseln?</h3>
                <p className="text-muted-foreground text-sm">Ja, du kannst jederzeit upgraden oder downgraden. Änderungen werden sofort wirksam.</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Gibt es eine kostenlose Testversion?</h3>
                <p className="text-muted-foreground text-sm">Ja, neue Nutzer erhalten 7 Tage kostenlosen Premium-Zugang.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Premium;