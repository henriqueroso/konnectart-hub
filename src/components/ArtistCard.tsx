import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";

interface ArtistCardProps {
  id: string;
  name: string;
  artisticName?: string;
  category: string;
  rating: number;
  reviewCount: number;
  basePrice: number;
  profileImage: string;
  portfolioPreview: string;
}

export const ArtistCard = ({
  id,
  name,
  artisticName,
  category,
  rating,
  reviewCount,
  basePrice,
  profileImage,
  portfolioPreview,
}: ArtistCardProps) => {
  return (
    <Link to={`/artist/${id}`}>
      <Card className="group overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
        <div className="aspect-square overflow-hidden relative">
          <img
            src={portfolioPreview}
            alt={artisticName || name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <CardContent className="p-4">
          <div className="mb-3 flex items-start justify-between">
            <div className="flex items-center gap-3">
              <img
                src={profileImage}
                alt={artisticName || name}
                className="h-10 w-10 rounded-full object-cover ring-2 ring-secondary/20"
              />
              <div>
                <h3 className="font-semibold text-card-foreground">
                  {artisticName || name}
                </h3>
                <p className="text-xs text-muted-foreground">{category}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="text-sm font-semibold text-foreground">{rating}</span>
              <span className="text-xs text-muted-foreground">({reviewCount})</span>
            </div>
            <Badge variant="secondary" className="bg-secondary/10 text-secondary">
              A partir de R$ {basePrice}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
