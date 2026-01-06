import { Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";

interface NavigationCardProps {
  to: string;
  icon: LucideIcon;
  emoji: string;
  title: string;
  description: string;
  gradientClass: string;
  delay?: number;
}

const NavigationCard = ({ 
  to, 
  icon: Icon, 
  emoji, 
  title, 
  description, 
  gradientClass,
  delay = 0 
}: NavigationCardProps) => {
  return (
    <Link
      to={to}
      className={`
        btn-nav animate-pop-in opacity-0 w-full
        ${gradientClass}
      `}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
    >
      <span className="text-5xl" role="img" aria-hidden="true">{emoji}</span>
      <Icon className="w-8 h-8 text-foreground/80" aria-hidden="true" />
      <span className="text-xl font-bold text-foreground">{title}</span>
      <span className="text-sm text-muted-foreground text-center">{description}</span>
    </Link>
  );
};

export default NavigationCard;
