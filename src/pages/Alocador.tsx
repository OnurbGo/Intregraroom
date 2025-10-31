import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout/Layout";
import { turmasPendentes, resultadoAlocacao } from "@/data/mockData";
import {
  Brain,
  Play,
  AlertTriangle,
  CheckCircle,
  Users,
  MapPin,
  Clock,
  Lightbulb,
  RefreshCw,
  Calendar,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

export default function Alocador() {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [progress, setProgress] = useState(0);

  const executarAlocacao = () => {
    setIsProcessing(true);
    setProgress(0);
    setShowResults(false);

    // Simular processamento
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setShowResults(true);
          toast.success("Alocação concluída com sucesso!");
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const resolverConflito = (turma: string, sugestao: any) => {
    toast.success(`Conflito resolvido! ${turma} alocada em ${sugestao.sala}`);
    // Aqui iria a lógica real de resolver o conflito
  };

  const confirmarAlocacoes = () => {
    toast.success("Alocações confirmadas com sucesso!");
    setTimeout(() => navigate("/calendario"), 1000);
  };

  const visualizarCalendario = () => {
    navigate("/calendario");
  };

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Alocador Automático
            </h1>
            <p className="text-muted-foreground">
              Sistema inteligente de alocação de turmas
            </p>
          </div>
          <Button
            onClick={executarAlocacao}
            disabled={isProcessing}
            className="bg-gradient-primary hover:bg-primary-hover"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Processando...
              </>
            ) : (
              <>
                <Brain className="h-4 w-4 mr-2" />
                Executar Alocação
              </>
            )}
          </Button>
        </div>

        {/* Turmas Pendentes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Turmas Pendentes de Alocação
            </CardTitle>
            <CardDescription>
              {turmasPendentes.length} turmas aguardando alocação automática
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {turmasPendentes.map((turma, index) => (
                <div
                  key={turma.codigo}
                  className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary/10 text-primary w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold text-xs">
                      {turma.codigo.slice(0, 3)}
                    </div>
                    <div>
                      <h4 className="font-medium">
                        {turma.codigo} - {turma.disciplina}
                      </h4>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {turma.alunos} alunos
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {turma.horario}
                        </span>
                        <span>{turma.professor}</span>
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline">Pendente</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Processamento */}
        {isProcessing && (
          <Card>
            <CardContent className="p-6">
              <div className="text-center space-y-4">
                <div className="bg-primary/10 text-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <Brain className="h-8 w-8 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-lg font-medium">
                    Processando Alocação Inteligente
                  </h3>
                  <p className="text-muted-foreground">
                    Analisando compatibilidade de horários, capacidades e
                    recursos...
                  </p>
                </div>
                <div className="w-full max-w-md mx-auto">
                  <Progress value={progress} className="h-2" />
                  <p className="text-sm text-muted-foreground mt-2">
                    {progress}% concluído
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Resultados */}
        {showResults && (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2 text-accent" />
                  Resultados da Alocação
                </CardTitle>
                <CardDescription>
                  Alocação concluída com 2 sucessos e 1 conflito detectado
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {resultadoAlocacao.map((resultado, index) => (
                  <div key={resultado.turma}>
                    {index > 0 && <Separator />}

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="bg-primary/10 text-primary w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold text-xs">
                            {resultado.turma.slice(0, 3)}
                          </div>
                          <div>
                            <h4 className="font-medium">
                              {resultado.turma} - {resultado.disciplina}
                            </h4>
                            <div className="flex items-center space-x-2">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">
                                {resultado.salaRecomendada}
                              </span>
                              <span className="text-sm text-muted-foreground">
                                ({resultado.capacidade} lugares)
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-muted-foreground">
                              Score:
                            </span>
                            <Badge
                              variant={
                                resultado.score >= 90
                                  ? "default"
                                  : resultado.score >= 70
                                  ? "secondary"
                                  : "destructive"
                              }
                            >
                              {resultado.score}%
                            </Badge>
                          </div>
                        </div>
                      </div>

                      {/* Conflitos */}
                      {resultado.conflitos.map((conflito, conflictIndex) => (
                        <Card
                          key={conflictIndex}
                          className="bg-error/5 border-error/20"
                        >
                          <CardHeader>
                            <CardTitle className="text-sm flex items-center text-error">
                              <AlertTriangle className="h-4 w-4 mr-2" />
                              Conflito Detectado
                            </CardTitle>
                            <CardDescription>
                              {conflito.descricao}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              <div className="flex items-center">
                                <Lightbulb className="h-4 w-4 mr-2 text-warning" />
                                <span className="text-sm font-medium">
                                  Sugestões de Resolução:
                                </span>
                              </div>
                              <div className="space-y-2">
                                {conflito.sugestoes.map(
                                  (sugestao, sugestaoIndex) => (
                                    <div
                                      key={sugestaoIndex}
                                      className="flex items-center justify-between p-3 bg-background rounded-lg border border-border"
                                    >
                                      <div>
                                        <div className="flex items-center space-x-2">
                                          <MapPin className="h-4 w-4 text-muted-foreground" />
                                          <span className="font-medium">
                                            {sugestao.sala}
                                          </span>
                                          <Badge
                                            variant="outline"
                                            className="text-xs"
                                          >
                                            Score: {sugestao.score}%
                                          </Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground mt-1">
                                          {sugestao.motivo}
                                        </p>
                                      </div>
                                      <Button
                                        size="sm"
                                        onClick={() =>
                                          resolverConflito(
                                            resultado.turma,
                                            sugestao
                                          )
                                        }
                                        className="bg-accent hover:bg-accent-hover"
                                      >
                                        Aplicar
                                      </Button>
                                    </div>
                                  )
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}

                      {/* Sucesso */}
                      {resultado.conflitos.length === 0 && (
                        <div className="flex items-center p-3 bg-accent-light rounded-lg border border-accent/20">
                          <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                          <span className="text-sm font-medium text-accent">
                            Alocação realizada com sucesso!
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Ações Finais */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="outline" onClick={visualizarCalendario}>
                    <Calendar className="h-4 w-4 mr-2" />
                    Visualizar no Calendário
                  </Button>
                  <Button
                    className="bg-gradient-primary hover:bg-primary-hover"
                    onClick={confirmarAlocacoes}
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Confirmar Alocações
                  </Button>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {/* Informações do Sistema */}
        {!showResults && !isProcessing && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="h-5 w-5 mr-2" />
                Como Funciona o Alocador Inteligente
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="bg-primary/10 text-primary w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                    1
                  </div>
                  <h4 className="font-medium">Análise</h4>
                  <p className="text-sm text-muted-foreground">
                    Analisa horários, capacidade e recursos necessários
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-primary/10 text-primary w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                    2
                  </div>
                  <h4 className="font-medium">Otimização</h4>
                  <p className="text-sm text-muted-foreground">
                    Calcula a melhor combinação turma-sala disponível,
                    <br /> Incluindo a menor distância entre as salas de um
                    mesmo professor.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-primary/10 text-primary w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                    3
                  </div>
                  <h4 className="font-medium">Resolução</h4>
                  <p className="text-sm text-muted-foreground">
                    Sugere soluções automáticas para conflitos
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
