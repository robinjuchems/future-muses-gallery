import { Heart, MessageCircle, Lock, Star } from 'lucide-react';

interface MuseCardProps {
  name: string;
  image: string;
  description: string;
  subscribers: number;
  isOnline?: boolean;
  isFeatured?: boolean;
}

const MuseCard = ({ 
  name, 
  image, 
  description, 
  subscribers, 
  isOnline = false, 
  isFeatured = false 
}: MuseCardProps) => {
  return (
    <div className={`${isFeatured ? 'muse-card-featured' : 'muse-card'} group`}>
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-64 md:h-80 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Online Status */}
        {isOnline && (
          <div className="absolute top-4 left-4 flex items-center space-x-1 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>ONLINE</span>
          </div>
        )}
        
        {/* Featured Badge */}
        {isFeatured && (
          <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
            <Star className="w-3 h-3" />
            <span>FEATURED</span>
          </div>
        )}
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex space-x-2">
            <button className="btn-primary p-2 rounded-full">
              <Heart className="w-4 h-4" />
            </button>
            <button className="btn-primary p-2 rounded-full">
              <MessageCircle className="w-4 h-4" />
            </button>
            <button className="btn-primary p-2 rounded-full">
              <Lock className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="heading-secondary text-lg">{name}</h3>
          <div className="text-sm text-muted-foreground">
            {subscribers.toLocaleString()} subscribers
          </div>
        </div>
        
        <p className="text-luxury text-sm mb-4 line-clamp-2">
          {description}
        </p>
        
        <div className="flex items-center justify-between">
          <button className="btn-outline text-xs px-4 py-2">
            View Profile
          </button>
          <button className="btn-primary text-xs px-4 py-2">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default MuseCard;