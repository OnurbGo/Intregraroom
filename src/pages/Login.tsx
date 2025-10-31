import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('admin@universidadesaobento.edu.br');
  const [password, setPassword] = useState('demo123');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - em um sistema real teria validação
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-dashboard flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-3">
            <div className="bg-gradient-primary text-primary-foreground p-3 rounded-xl">
              <Building2 className="h-8 w-8" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-bold text-foreground">IntegraRoom</h1>
              <p className="text-sm text-muted-foreground">Sistema de Gestão de Ensalamento</p>
            </div>
          </Link>
        </div>

        {/* Login Form */}
        <Card className="shadow-modal">
          <CardHeader>
            <CardTitle>Fazer Login</CardTitle>
            <CardDescription>
              Acesse o sistema de gestão de ensalamento
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu.email@universidadesaobento.edu.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <Button type="submit" className="w-full bg-gradient-primary hover:bg-primary-hover">
                Entrar no Sistema
              </Button>
            </form>

            <div className="mt-4 text-center">
              <Link 
                to="/forgot-password" 
                className="text-sm text-primary hover:text-primary-hover"
              >
                Esqueceu sua senha?
              </Link>
            </div>

            {/* Demo credentials info */}
            <div className="mt-6 p-3 bg-accent-light rounded-lg border border-accent/20">
              <p className="text-xs text-accent font-medium mb-1">Credenciais de demonstração:</p>
              <p className="text-xs text-neutral-600">Email: admin@universidadesaobento.edu.br</p>
              <p className="text-xs text-neutral-600">Senha: demo123</p>
            </div>
          </CardContent>
        </Card>

        {/* Back to landing */}
        <div className="text-center mt-6">
          <Link 
            to="/" 
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            ← Voltar à página inicial
          </Link>
        </div>
      </div>
    </div>
  );
}