import React from 'react';
import {
  BadgeCheck,
  Building2,
  Construction,
  Landmark,
  MapPin,
  MessageCircleHeart,
  MessageSquareWarning,
  Sparkles,
  Store,
  Trash2,
} from 'lucide-react';

export const ServiceIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'w-5 h-5',
}) => {
  switch (name) {
    case 'BadgeCheck':
      return <BadgeCheck className={className} />;
    case 'Store':
      return <Store className={className} />;
    case 'MapPin':
      return <MapPin className={className} />;
    case 'Building2':
      return <Building2 className={className} />;
    case 'Trash2':
      return <Trash2 className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Construction':
      return <Construction className={className} />;
    case 'Landmark':
      return <Landmark className={className} />;
    case 'MessageSquareWarning':
      return <MessageSquareWarning className={className} />;
    case 'MessageCircleHeart':
      return <MessageCircleHeart className={className} />;
    default:
      return <Landmark className={className} />;
  }
};
