import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Building2, Home } from 'lucide-react';
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-dashboard flex items-center justify-center p-4">
      <div className="text-center max-w-md mx-auto">
        {/* Logo */}
        <div className="flex items-center justify-center space-x-3 mb-8">
          <div className="bg-gradient-primary text-primary-foreground p-3 rounded-xl">
            <Building2 className="h-8 w-8" />
          </div>
          <div className="text-left">
            <h1 className="text-2xl font-bold text-foreground">IntegraRoom</h1>
            <p className="text-sm text-muted-foreground">Sistema de Gestão de Ensalamento</p>
          </div>
        </div>

        <div className="dashboard-card p-8 text-center">
          <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl font-bold text-foreground mb-4">Página Não Encontrada</h2>
          <p className="text-muted-foreground mb-6">
            A página que você está procurando não existe ou foi movida.
          </p>
          <div className="space-y-3">
            <Link to="/dashboard">
              <Button className="w-full bg-gradient-primary hover:bg-primary-hover">
                <Home className="h-4 w-4 mr-2" />
                Ir para o Dashboard
              </Button>
            </Link>
            <Link to="/">
              <Button variant="outline" className="w-full">
                Voltar ao Início
              </Button>
            </Link>
          </div>
        </div>

        <p className="text-xs text-muted-foreground mt-6">
          Rota tentada: <code className="bg-neutral-100 px-2 py-1 rounded text-xs">{location.pathname}</code>
        </p>
      </div>
    </div>
  );
};

export default NotFound;
