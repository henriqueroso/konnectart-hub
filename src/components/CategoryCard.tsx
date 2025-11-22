import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  artistCount: number;
  href: string;
}

export const CategoryCard = ({ title, description, icon: Icon, artistCount, href }: CategoryCardProps) => {
  return (
    <Link to={href}>
      <Card className="group transition-all hover:scale-105 hover:shadow-lg">
        <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
          <div className="rounded-full bg-gradient-secondary p-4 transition-transform group-hover:rotate-12">
            <Icon className="h-8 w-8 text-secondary-foreground" />
          </div>
          <div>
            <h3 className="mb-1 text-lg font-semibold text-card-foreground">{title}</h3>
            <p className="mb-2 text-sm text-muted-foreground">{description}</p>
            <p className="text-xs font-medium text-secondary">{artistCount}+ artistas</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
