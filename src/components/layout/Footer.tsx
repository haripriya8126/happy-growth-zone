import { Heart, Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t border-border py-10 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🌱</span>
              <span className="text-lg font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                MindBloom
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Supporting every child's growth, one step at a time. A smart and simple platform for caregivers.
            </p>
          </div>

          {/* Disclaimer */}
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-3">Important Notice</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              MindBloom is a supportive tool and not a substitute for professional medical or psychological advice. Always consult qualified professionals for clinical guidance.
            </p>
          </div>

          {/* Privacy */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-4 h-4 text-secondary" />
              <h4 className="font-semibold text-sm text-foreground">Privacy First</h4>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your data is secure and never shared. All information stays on your device and is never transmitted to external servers.
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-destructive fill-destructive" />
            <span>for every family</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} MindBloom. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
