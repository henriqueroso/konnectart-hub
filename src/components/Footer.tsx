import { Link } from "react-router-dom";
import logo from "@/assets/logo-konnectart.png";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <Link to="/" className="mb-4 flex items-center gap-2">
              <img src={logo} alt="KonnectArt" className="h-10 w-10" />
              <span className="text-xl font-bold text-foreground">KonnectArt</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Conectando artistas e clientes de forma simples e segura.
            </p>
            <div className="mt-4 flex gap-3">
              <a href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Para Artistas</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/register?type=artist" className="text-muted-foreground hover:text-secondary transition-colors">
                  Criar Conta de Artista
                </Link>
              </li>
              <li>
                <Link to="/plans" className="text-muted-foreground hover:text-secondary transition-colors">
                  Planos Premium
                </Link>
              </li>
              <li>
                <Link to="/help/artist" className="text-muted-foreground hover:text-secondary transition-colors">
                  Central de Ajuda
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Para Clientes</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/register?type=client" className="text-muted-foreground hover:text-secondary transition-colors">
                  Criar Conta de Cliente
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-muted-foreground hover:text-secondary transition-colors">
                  Como Funciona
                </Link>
              </li>
              <li>
                <Link to="/help/client" className="text-muted-foreground hover:text-secondary transition-colors">
                  Suporte
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Empresa</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-secondary transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-muted-foreground hover:text-secondary transition-colors">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-muted-foreground hover:text-secondary transition-colors">
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 KonnectArt. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
