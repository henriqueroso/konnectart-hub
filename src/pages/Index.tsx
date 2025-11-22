import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CategoryCard } from "@/components/CategoryCard";
import { ArtistCard } from "@/components/ArtistCard";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Palette, 
  Video, 
  Music, 
  Camera, 
  PenTool, 
  Code,
  BookOpen,
  Shapes
} from "lucide-react";

const Index = () => {
  const categories = [
    {
      title: "Artes Visuais",
      description: "Pintura, Desenho, Ilustração",
      icon: Palette,
      artistCount: 1250,
      href: "/category/visual-arts",
    },
    {
      title: "Artes Digitais",
      description: "Edição, Motion Design, 3D",
      icon: Video,
      artistCount: 980,
      href: "/category/digital-arts",
    },
    {
      title: "Música",
      description: "Composição, Instrumental, Mix",
      icon: Music,
      artistCount: 750,
      href: "/category/music",
    },
    {
      title: "Fotografia",
      description: "Ensaios, Eventos, Produto",
      icon: Camera,
      artistCount: 620,
      href: "/category/photography",
    },
    {
      title: "Design",
      description: "Gráfico, UI/UX, Branding",
      icon: PenTool,
      artistCount: 890,
      href: "/category/design",
    },
    {
      title: "Desenvolvimento",
      description: "Web, Mobile, Software",
      icon: Code,
      artistCount: 540,
      href: "/category/development",
    },
    {
      title: "Literatura",
      description: "Redação, Roteiro, Poesia",
      icon: BookOpen,
      artistCount: 420,
      href: "/category/literature",
    },
    {
      title: "Escultura",
      description: "Argila, Madeira, Metal",
      icon: Shapes,
      artistCount: 310,
      href: "/category/sculpture",
    },
  ];

  const featuredArtists = [
    {
      id: "1",
      name: "Maria Silva",
      artisticName: "Mari Arts",
      category: "Ilustração Digital",
      rating: 4.9,
      reviewCount: 127,
      basePrice: 250,
      profileImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      portfolioPreview: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800",
    },
    {
      id: "2",
      name: "João Santos",
      artisticName: "J. Santos Studio",
      category: "Fotografia",
      rating: 5.0,
      reviewCount: 89,
      basePrice: 400,
      profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      portfolioPreview: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800",
    },
    {
      id: "3",
      name: "Ana Costa",
      category: "Design Gráfico",
      rating: 4.8,
      reviewCount: 156,
      basePrice: 300,
      profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
      portfolioPreview: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800",
    },
    {
      id: "4",
      name: "Pedro Lima",
      artisticName: "PL Music",
      category: "Composição Musical",
      rating: 4.9,
      reviewCount: 73,
      basePrice: 500,
      profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
      portfolioPreview: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />

      {/* Categories Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center animate-fade-up">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Explore por Categoria
            </h2>
            <p className="text-muted-foreground">
              Encontre o artista perfeito para o seu projeto
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <div 
                key={category.title}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CategoryCard {...category} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Artists Section */}
      <section className="bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-center justify-between animate-fade-up">
            <div>
              <h2 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">
                Artistas em Destaque
              </h2>
              <p className="text-muted-foreground">
                Conheça alguns dos nossos talentos mais requisitados
              </p>
            </div>
            <Button 
              variant="outline" 
              className="hidden md:flex hover:scale-105 transition-transform"
              asChild
            >
              <Link to="/explore">Ver Todos</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredArtists.map((artist, index) => (
              <div 
                key={artist.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <ArtistCard {...artist} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center animate-fade-up">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Como Funciona
            </h2>
            <p className="text-muted-foreground">
              Conectar-se com artistas nunca foi tão fácil
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-secondary hover:scale-110 transition-transform cursor-pointer">
                <span className="text-2xl font-bold text-secondary-foreground">1</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Busque e Explore</h3>
              <p className="text-muted-foreground">
                Navegue por categorias ou use filtros avançados para encontrar o artista ideal
              </p>
            </div>

            <div className="text-center animate-fade-up" style={{ animationDelay: "0.4s" }}>
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-accent hover:scale-110 transition-transform cursor-pointer">
                <span className="text-2xl font-bold text-accent-foreground">2</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Contrate com Segurança</h3>
              <p className="text-muted-foreground">
                Envie uma solicitação, converse pelo chat e acompanhe todo o processo
              </p>
            </div>

            <div className="text-center animate-fade-up" style={{ animationDelay: "0.6s" }}>
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-primary hover:scale-110 transition-transform cursor-pointer">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Avalie a Experiência</h3>
              <p className="text-muted-foreground">
                Após a conclusão, avalie o artista e ajude a comunidade
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
