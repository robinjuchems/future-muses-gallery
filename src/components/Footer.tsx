import { Instagram, Twitter, Youtube, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-12">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Logo */}
        <div className="text-center mb-6">
          <h3 className="future-logo text-2xl mb-2">FUTURE</h3>
          <p className="text-muted-foreground text-sm">Where AI meets desire</p>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-6">
          <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
            <Heart className="w-5 h-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
            <Youtube className="w-5 h-5" />
          </a>
        </div>

        {/* Links */}
        <div className="flex justify-center space-x-8 mb-6 text-sm">
          <a href="#" className="text-muted-foreground hover:text-accent transition-colors">About</a>
          <a href="#" className="text-muted-foreground hover:text-accent transition-colors">Privacy</a>
          <a href="#" className="text-muted-foreground hover:text-accent transition-colors">Terms</a>
          <a href="#" className="text-muted-foreground hover:text-accent transition-colors">Support</a>
        </div>

        {/* Copyright */}
        <div className="text-center text-muted-foreground text-xs">
          <p>&copy; 2024 FUTURE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;