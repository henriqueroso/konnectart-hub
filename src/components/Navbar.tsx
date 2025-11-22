import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, Menu } from "lucide-react";
import logo from "@/assets/logo-konnectart.png";

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="KonnectArt" className="h-10 w-10" />
          <span className="text-xl font-bold text-foreground">KonnectArt</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/explore" className="text-sm font-medium text-foreground hover:text-secondary transition-colors">
            Explorar
          </Link>
          <Link to="/artists" className="text-sm font-medium text-foreground hover:text-secondary transition-colors">
            Artistas
          </Link>
          <Link to="/how-it-works" className="text-sm font-medium text-foreground hover:text-secondary transition-colors">
            Como Funciona
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="outline" asChild className="hidden md:flex">
            <Link to="/login">Entrar</Link>
          </Button>
          <Button asChild className="hidden md:flex bg-gradient-secondary hover:opacity-90">
            <Link to="/register">Criar Conta</Link>
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
};
