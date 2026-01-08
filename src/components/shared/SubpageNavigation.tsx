import { Link, useNavigate } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SubpageNavigationProps {
  backTo: string;
  backLabel: string;
}

const SubpageNavigation = ({ backTo, backLabel }: SubpageNavigationProps) => {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex gap-3 bg-card/95 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-border">
      <Button
        onClick={() => navigate(backTo)}
        variant="outline"
        size="lg"
        className="rounded-full px-6 py-3 text-lg font-bold"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        {backLabel}
      </Button>
      <Button
        asChild
        variant="outline"
        size="lg"
        className="rounded-full px-6 py-3 text-lg font-bold"
      >
        <Link to="/">
          <Home className="w-5 h-5 mr-2" />
          Home
        </Link>
      </Button>
    </div>
  );
};

export default SubpageNavigation;
