import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, Heart, MessageCircle } from 'lucide-react';
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-elegant">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link 
              to="/" 
              className="future-logo text-2xl hover:text-accent transition-colors duration-300 relative group"
            >
              FUTURESEX
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`nav-link relative group ${location.pathname === '/' ? 'text-accent' : ''}`}
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link 
              to="/muses" 
              className={`nav-link relative group ${location.pathname === '/muses' ? 'text-accent' : ''}`}
            >
              Muses
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link 
              to="/explore" 
              className={`nav-link relative group ${location.pathname === '/explore' ? 'text-accent' : ''}`}
            >
              Explore
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link 
              to="/premium" 
              className={`nav-link relative group ${location.pathname === '/premium' ? 'text-accent' : ''}`}
            >
              Premium
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 text-muted-foreground hover:text-accent transition-all duration-300 hover:bg-secondary rounded-lg hover:shadow-glow">
              <Heart className="w-5 h-5" />
            </button>
            <button className="p-2 text-muted-foreground hover:text-accent transition-all duration-300 hover:bg-secondary rounded-lg hover:shadow-glow">
              <MessageCircle className="w-5 h-5" />
            </button>
            <Link to="/premium" className="btn-primary hover:shadow-glow">
              Subscribe
            </Link>
            <Link 
              to="/profile" 
              className="p-2 text-muted-foreground hover:text-accent transition-all duration-300 hover:bg-secondary rounded-lg hover:shadow-glow"
            >
              <User className="w-6 h-6" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-muted-foreground hover:text-accent transition-colors">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && <div className="md:hidden border-t border-border bg-background">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link to="/" className={`block px-3 py-2 nav-link ${location.pathname === '/' ? 'text-accent' : ''}`}>Home</Link>
              <Link to="/muses" className={`block px-3 py-2 nav-link ${location.pathname === '/muses' ? 'text-accent' : ''}`}>Muses</Link>
              <Link to="/explore" className={`block px-3 py-2 nav-link ${location.pathname === '/explore' ? 'text-accent' : ''}`}>Explore</Link>
              <Link to="/premium" className={`block px-3 py-2 nav-link ${location.pathname === '/premium' ? 'text-accent' : ''}`}>Premium</Link>
              <div className="border-t border-border mt-4 pt-4">
                <Link to="/premium" className="w-full btn-primary mb-2 block text-center">
                  Subscribe
                </Link>
                <div className="flex items-center justify-center space-x-4">
                  <button className="text-muted-foreground hover:text-accent transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="text-muted-foreground hover:text-accent transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </button>
                  <Link to="/profile" className="text-muted-foreground hover:text-accent transition-colors">
                    <User className="w-6 h-6" />
                  </Link>
                </div>
              </div>
            </div>
          </div>}
      </div>
    </nav>
  );
};
export default Navigation;