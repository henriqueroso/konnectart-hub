import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-20 md:py-32">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE4YzAtMS4xLS45LTItMi0yaC00Yy0xLjEgMC0yIC45LTIgMnY0YzAgMS4xLjkgMiAyIDJoNGMxLjEgMCAyLS45IDItMnYtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />
      
      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl lg:text-7xl animate-fade-up">
            Conecte-se com{" "}
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent animate-pulse-slow">
              Artistas Incríveis
            </span>
          </h1>
          <p className="mb-8 text-lg text-primary-foreground/90 md:text-xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
            O marketplace que conecta clientes a artistas independentes de todas as áreas criativas.
            Encontre, contrate e avalie talentos únicos.
          </p>

          <div className="mx-auto mb-8 max-w-2xl animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <form action="/explore" className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  name="search"
                  placeholder="Buscar artistas, categorias ou estilos..."
                  className="h-12 bg-background pl-10 text-base transition-all focus:ring-2 focus:ring-secondary"
                />
              </div>
              <Button size="lg" type="submit" className="bg-accent hover:bg-accent/90 hover:scale-105 transition-all">
                Buscar
              </Button>
            </form>
          </div>

          <div className="flex flex-wrap justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <Button size="lg" asChild className="bg-secondary hover:bg-secondary/90 hover:scale-105 transition-all">
              <Link to="/register?type=artist">Sou Artista</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary-foreground/20 bg-background/10 text-primary-foreground hover:bg-background/20 hover:scale-105 transition-all">
              <Link to="/register?type=client">Busco Artistas</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
