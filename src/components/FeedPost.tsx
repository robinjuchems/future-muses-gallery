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
    <div className="bg-gradient-to-br from-card to-secondary border border-border rounded-xl overflow-hidden mb-8 shadow-elegant hover:shadow-glow transition-all duration-500 hover:-translate-y-1">
      {/* Header */}
      <div className="flex items-center justify-between p-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent-hover rounded-full blur-sm opacity-30"></div>
            <img 
              src={muse.avatar} 
              alt={muse.name}
              className="relative w-14 h-14 rounded-full object-cover border-2 border-accent hover:border-accent-hover transition-colors"
            />
            {muse.isOnline && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-3 border-background rounded-full animate-pulse"></div>
            )}
          </div>
          <div>
            <h3 className="font-inter font-bold text-foreground text-lg hover:text-accent transition-colors cursor-pointer">{muse.name}</h3>
            <p className="text-muted-foreground text-sm uppercase tracking-wide">{timestamp}</p>
          </div>
        </div>
        <button className="p-2 text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-lg transition-all duration-300">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      {content.type === 'image' && content.image && (
        <div className="relative overflow-hidden">
          <img 
            src={content.image} 
            alt="Post content"
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
          />
          {isLocked && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center text-white p-8">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-accent rounded-full blur-lg opacity-50"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-accent to-accent-hover rounded-full flex items-center justify-center mx-auto">
                    <Eye className="w-10 h-10" />
                  </div>
                </div>
                <p className="font-inter font-bold text-xl mb-4">Premium Content</p>
                <button className="btn-primary text-lg px-8 py-3 hover:shadow-glow">
                  Subscribe to View
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {content.caption && (
        <div className="p-6">
          <p className="text-foreground leading-relaxed text-lg">
            <span className="font-inter font-bold text-accent">{muse.name}</span>{' '}
            {showFullText ? content.caption : content.caption.slice(0, 120)}
            {content.caption.length > 120 && (
              <button 
                onClick={() => setShowFullText(!showFullText)}
                className="text-accent hover:text-accent-hover ml-2 font-medium transition-colors"
              >
                {showFullText ? 'Show less' : '...more'}
              </button>
            )}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="border-t border-border bg-background/50 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-8">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={`flex items-center space-x-3 transition-all duration-300 hover:scale-110 ${
                isLiked ? 'text-accent' : 'text-muted-foreground hover:text-accent'
              }`}
            >
              <Heart className={`w-7 h-7 ${isLiked ? 'fill-current' : ''}`} />
              <span className="font-inter font-bold text-lg">{stats.likes + (isLiked ? 1 : 0)}</span>
            </button>
            <button className="flex items-center space-x-3 text-muted-foreground hover:text-accent transition-all duration-300 hover:scale-110">
              <MessageCircle className="w-7 h-7" />
              <span className="font-inter font-bold text-lg">{stats.comments}</span>
            </button>
            <button className="text-muted-foreground hover:text-accent transition-all duration-300 hover:scale-110">
              <Share className="w-7 h-7" />
            </button>
          </div>
          <div className="flex items-center space-x-2 text-muted-foreground bg-background rounded-lg px-3 py-2">
            <Eye className="w-5 h-5" />
            <span className="font-medium">{stats.views.toLocaleString()}</span>
          </div>
        </div>
        
        {/* Quick actions */}
        <div className="flex space-x-3">
          <button className="btn-outline flex-1 py-3 hover:bg-accent/10 hover:border-accent">
            Chat with {muse.name}
          </button>
          <button className="btn-primary flex-1 py-3 hover:shadow-glow">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedPost;