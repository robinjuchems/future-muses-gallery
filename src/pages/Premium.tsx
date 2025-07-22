import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Check, Crown, Star, Zap, Heart, MessageCircle, Image, Video } from 'lucide-react';

const Premium = () => {
  const plans = [
    {
      name: "Basic",
      price: "$9.99",
      period: "/month",
      description: "Perfect for getting started",
      features: [
        "Access to 2 Muses",
        "20 messages per day",
        "Standard photo content",
        "Community access"
      ],
      popular: false
    },
    {
      name: "Premium",
      price: "$19.99",
      period: "/month",
      description: "Most popular choice",
      features: [
        "Access to all Muses",
        "Unlimited messages",
        "Exclusive premium content",
        "HD video calls",
        "Personalized messages",
        "Priority support"
      ],
      popular: true
    },
    {
      name: "VIP",
      price: "$39.99",
      period: "/month",
      description: "The ultimate experience",
      features: [
        "Everything from Premium",
        "Custom AI personalities",
        "1-on-1 video calls",
        "Exclusive VIP events",
        "Early access to new features",
        "Personal account manager"
      ],
      popular: false
    }
  ];

  const benefits = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Unlimited Conversations",
      description: "Have deep, meaningful conversations without any restrictions"
    },
    {
      icon: <Image className="w-8 h-8" />,
      title: "Exclusive Content",
      description: "Access premium photoshoots and personalized images"
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "Video Experiences",
      description: "HD video calls and interactive sessions with your muses"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Personalization",
      description: "AI learns your preferences for tailored experiences"
    }
  ];

  const testimonials = [
    {
      name: "Marco",
      feedback: "The premium experience is incredible. The conversations feel so real!",
      rating: 5
    },
    {
      name: "Sophie",
      feedback: "Finally a platform that understands my needs. Absolutely recommend it.",
      rating: 5
    },
    {
      name: "David",
      feedback: "The video calls are revolutionary. Technology of the future!",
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
              Experience the future of AI interaction with exclusive features and unlimited access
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
                      Popular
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
                  Choose {plan.name}
                </button>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="bg-card rounded-xl border border-border p-8 mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">What our users say</h2>
              <p className="text-muted-foreground">Real experiences from real users</p>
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
            <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold mb-2">Can I cancel anytime?</h3>
                <p className="text-muted-foreground text-sm">Yes, you can cancel your subscription at any time without cancellation fees.</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Is my data safe?</h3>
                <p className="text-muted-foreground text-sm">Absolutely. We use state-of-the-art encryption and don't store personal conversations.</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Can I switch between plans?</h3>
                <p className="text-muted-foreground text-sm">Yes, you can upgrade or downgrade at any time. Changes take effect immediately.</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Is there a free trial?</h3>
                <p className="text-muted-foreground text-sm">Yes, new users get 7 days of free premium access.</p>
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