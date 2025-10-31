import { Link } from "react-router-dom";
import { Building2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-integraroom.jpg";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-dashboard">
      {/* Header */}
      <header className="bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-primary text-primary-foreground p-2 rounded-lg">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">IntegraRoom</h1>
              <p className="text-xs text-muted-foreground">
                Sistema de Gestão de Ensalamento
              </p>
            </div>
          </div>
          <Link to="/login">
            <Button variant="outline">Fazer Login</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              <span className="block mb-4">Gestão Inteligente de</span>
              <span className="inline-block bg-gradient-primary text-white px-3 py-1 rounded-2xl">
                Ensalamento
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Otimize a alocação de salas, resolva conflitos automaticamente e
              monitore a ocupação em tempo real no Centro Universitário
              Integrado.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/login">
                <Button
                  size="lg"
                  className="bg-gradient-primary hover:bg-primary-hover"
                >
                  Alocar Sala
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <img
              src={heroImage}
              alt="Sistema IntegraRoom - Dashboard de gestão de salas"
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-primary/10 rounded-2xl"></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-300 py-8 border-t border-neutral-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="bg-gradient-primary text-primary-foreground p-2 rounded-lg">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">IntegraRoom</p>
                <p className="text-xs text-neutral-400">
                  Centro Universitário Integrado
                </p>
              </div>
            </div>
            <p className="text-sm text-neutral-400">
              &copy; 2024 IntegraRoom - Sistema de demonstração para
              apresentação
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
