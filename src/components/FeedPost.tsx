import { Heart, MessageCircle, Share, MoreHorizontal, Eye } from 'lucide-react';
import { useState } from 'react';

interface FeedPostProps {
  muse: {
    name: string;
    avatar: string;
    isOnline?: boolean;
  };
  content: {
    type: 'image' | 'text' | 'video';
    image?: string;
    text?: string;
    caption?: string;
  };
  stats: {
    likes: number;
    comments: number;
    views: number;
  };
  timestamp: string;
  isLocked?: boolean;
}

const FeedPost = ({ muse, content, stats, timestamp, isLocked = false }: FeedPostProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [showFullText, setShowFullText] = useState(false);

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden mb-6">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img 
              src={muse.avatar} 
              alt={muse.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-accent"
            />
            {muse.isOnline && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full"></div>
            )}
          </div>
          <div>
            <h3 className="font-futura font-semibold text-foreground">{muse.name}</h3>
            <p className="text-muted-foreground text-sm">{timestamp}</p>
          </div>
        </div>
        <button className="text-muted-foreground hover:text-foreground">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      {content.type === 'image' && content.image && (
        <div className="relative">
          <img 
            src={content.image} 
            alt="Post content"
            className="w-full h-auto object-cover"
          />
          {isLocked && (
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8" />
                </div>
                <p className="font-futura font-medium mb-2">Premium Content</p>
                <button className="btn-primary text-sm">
                  Subscribe to View
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {content.caption && (
        <div className="p-4">
          <p className="text-foreground leading-relaxed">
            <span className="font-futura font-medium">{muse.name}</span>{' '}
            {showFullText ? content.caption : content.caption.slice(0, 120)}
            {content.caption.length > 120 && (
              <button 
                onClick={() => setShowFullText(!showFullText)}
                className="text-accent hover:text-accent-hover ml-1"
              >
                {showFullText ? 'Show less' : '...more'}
              </button>
            )}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={`flex items-center space-x-2 transition-colors ${
                isLiked ? 'text-accent' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Heart className={`w-6 h-6 ${isLiked ? 'fill-current' : ''}`} />
              <span className="font-futura font-medium">{stats.likes + (isLiked ? 1 : 0)}</span>
            </button>
            <button className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors">
              <MessageCircle className="w-6 h-6" />
              <span className="font-futura font-medium">{stats.comments}</span>
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Share className="w-6 h-6" />
            </button>
          </div>
          <div className="flex items-center space-x-1 text-muted-foreground text-sm">
            <Eye className="w-4 h-4" />
            <span>{stats.views}</span>
          </div>
        </div>
        
        {/* Quick actions */}
        <div className="flex space-x-2">
          <button className="btn-outline text-xs px-3 py-1">
            Chat with {muse.name}
          </button>
          <button className="btn-primary text-xs px-3 py-1">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedPost;