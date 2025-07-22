import { useState } from 'react';
import { Menu, X, User, Heart, MessageCircle } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="future-logo text-2xl">FUTURE</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="nav-link">Home</a>
            <a href="#" className="nav-link">Muses</a>
            <a href="#" className="nav-link">Explore</a>
            <a href="#" className="nav-link">Premium</a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-muted-foreground hover:text-accent transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <button className="text-muted-foreground hover:text-accent transition-colors">
              <MessageCircle className="w-5 h-5" />
            </button>
            <button className="btn-primary">
              Subscribe
            </button>
            <button className="text-muted-foreground hover:text-accent transition-colors">
              <User className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#" className="block px-3 py-2 nav-link">Home</a>
              <a href="#" className="block px-3 py-2 nav-link">Muses</a>
              <a href="#" className="block px-3 py-2 nav-link">Explore</a>
              <a href="#" className="block px-3 py-2 nav-link">Premium</a>
              <div className="border-t border-border mt-4 pt-4">
                <button className="w-full btn-primary mb-2">
                  Subscribe
                </button>
                <div className="flex items-center justify-center space-x-4">
                  <button className="text-muted-foreground hover:text-accent transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="text-muted-foreground hover:text-accent transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </button>
                  <button className="text-muted-foreground hover:text-accent transition-colors">
                    <User className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;