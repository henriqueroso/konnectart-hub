import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArtistCard } from "@/components/ArtistCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, SlidersHorizontal } from "lucide-react";

const Explore = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const allArtists = [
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
    {
      id: "5",
      name: "Carla Mendes",
      artisticName: "Carla M. Art",
      category: "Pintura",
      rating: 4.7,
      reviewCount: 98,
      basePrice: 350,
      profileImage: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400",
      portfolioPreview: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800",
    },
    {
      id: "6",
      name: "Rafael Alves",
      category: "Edição de Vídeo",
      rating: 4.9,
      reviewCount: 142,
      basePrice: 450,
      profileImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
      portfolioPreview: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=800",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="bg-gradient-hero py-12">
        <div className="container mx-auto px-4">
          <h1 className="mb-6 text-center text-4xl font-bold text-primary-foreground">
            Explorar Artistas
          </h1>
          
          <div className="mx-auto max-w-3xl">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Buscar por nome, categoria ou estilo..."
                  className="h-12 bg-background pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button size="lg" className="bg-accent hover:bg-accent/90">
                <SlidersHorizontal className="h-5 w-5" />
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <Select defaultValue="all">
                <SelectTrigger className="w-[180px] bg-background">
                  <SelectValue placeholder="Categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas Categorias</SelectItem>
                  <SelectItem value="visual">Artes Visuais</SelectItem>
                  <SelectItem value="digital">Artes Digitais</SelectItem>
                  <SelectItem value="music">Música</SelectItem>
                  <SelectItem value="photo">Fotografia</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="relevance">
                <SelectTrigger className="w-[180px] bg-background">
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevância</SelectItem>
                  <SelectItem value="rating">Melhor Avaliação</SelectItem>
                  <SelectItem value="price-low">Menor Preço</SelectItem>
                  <SelectItem value="price-high">Maior Preço</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-muted-foreground">
            {allArtists.length} artistas encontrados
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {allArtists.map((artist, index) => (
            <div 
              key={artist.id} 
              className="animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ArtistCard {...artist} />
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Explore;
