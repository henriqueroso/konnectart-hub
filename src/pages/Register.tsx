import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Palette, User } from "lucide-react";
import { toast } from "sonner";

const Register = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const defaultType = searchParams.get("type") || "artist";
  const [accountType, setAccountType] = useState(defaultType);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Conta de ${accountType === "artist" ? "artista" : "cliente"} criada com sucesso!`);
    setTimeout(() => navigate("/"), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-md animate-fade-up">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Criar Conta</CardTitle>
              <CardDescription>
                Escolha o tipo de conta e comece sua jornada na KonnectArt
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={accountType} onValueChange={setAccountType} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="artist" className="flex items-center gap-2">
                    <Palette className="h-4 w-4" />
                    Artista
                  </TabsTrigger>
                  <TabsTrigger value="client" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Cliente
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="artist">
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome Completo</Label>
                      <Input id="name" placeholder="Seu nome completo" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="artistic-name">Nome Artístico (opcional)</Label>
                      <Input id="artistic-name" placeholder="Como quer ser conhecido" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="seu@email.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Senha</Label>
                      <Input id="password" type="password" placeholder="••••••••" required />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-secondary">
                      Criar Conta de Artista
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="client">
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="client-name">Nome Completo</Label>
                      <Input id="client-name" placeholder="Seu nome completo" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="client-email">Email</Label>
                      <Input id="client-email" type="email" placeholder="seu@email.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="client-password">Senha</Label>
                      <Input id="client-password" type="password" placeholder="••••••••" required />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-accent">
                      Criar Conta de Cliente
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>

              <div className="mt-6 text-center text-sm">
                <span className="text-muted-foreground">Já tem uma conta? </span>
                <Link to="/login" className="font-medium text-secondary hover:underline">
                  Fazer login
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Register;
