import { Link, useLocation } from "react-router-dom";
import { Home, Gamepad2, BookOpen, Smile, Music, Users, Heart } from "lucide-react";
import StarCounter from "@/components/rewards/StarCounter";

const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/play", label: "Play", icon: Gamepad2 },
  { path: "/learn", label: "Learn", icon: BookOpen },
  { path: "/emotions", label: "Feelings", icon: Smile },
  { path: "/mood", label: "Mood", icon: Heart },
  { path: "/music", label: "Music", icon: Music },
  { path: "/parents", label: "Parents", icon: Users },
];

const Header = () => {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-3 group"
            aria-label="MindBloom Home"
          >
            <span className="text-4xl animate-wiggle" role="img" aria-hidden="true">🌱</span>
            <span className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              MindBloom
            </span>
          </Link>

          {/* Star Counter */}
          <div className="flex items-center gap-4">
            <StarCounter />

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-2" aria-label="Main navigation">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`
                      flex items-center gap-2 px-5 py-3 rounded-2xl text-lg font-semibold
                      transition-all duration-300 ease-out
                      ${isActive 
                        ? "bg-primary text-primary-foreground shadow-button" 
                        : "hover:bg-muted"
                      }
                    `}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav 
          className="lg:hidden pb-4 overflow-x-auto scrollbar-hide" 
          aria-label="Mobile navigation"
        >
          <div className="flex gap-2 min-w-max">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    flex flex-col items-center gap-1 px-4 py-3 rounded-2xl text-sm font-semibold
                    transition-all duration-300 ease-out min-w-[80px]
                    ${isActive 
                      ? "bg-primary text-primary-foreground shadow-button" 
                      : "bg-muted hover:bg-muted/80"
                    }
                  `}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className="w-6 h-6" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
