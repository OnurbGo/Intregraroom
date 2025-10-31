import { Layout } from "@/components/Layout/Layout";
import {
  ocupacaoPorBloco,
  salasSubutilizadas,
  ocupacaoPorPeriodo,
  evolucaoSemanal,
  salasData,
  salasDisponiveis,
  resultadoAlocacao,
  recentActivity,
} from "@/data/mockData";
import { useMemo, useState } from "react";
import {
  BarChart3,
  PieChart,
  TrendingUp,
  Download,
  Calendar,
  MapPin,
  Users,
  Clock,
  Building2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// dados vindos de src/data/mockData.ts

export default function Relatorios() {
  const [period, setPeriod] = useState("mes");

  // derive datasets from mockData depending on selected period
  const derivedEvolucao = useMemo(() => {
    // base: evolucaoSemanal (5 points)
    switch (period) {
      case "semana":
        return evolucaoSemanal;
      case "mes":
        // slightly smooth values for a monthly view
        return evolucaoSemanal.map((s, i) => ({
          semana: s.semana,
          ocupacao: Math.round(
            Math.max(0, Math.min(100, s.ocupacao + 1 * (i % 2 === 0 ? 1 : -1)))
          ),
        }));
      case "trimestre":
        return evolucaoSemanal.map((s) => ({
          semana: s.semana,
          ocupacao: Math.round(Math.max(0, Math.min(100, s.ocupacao - 3))),
        }));
      case "semestre":
        return evolucaoSemanal.map((s) => ({
          semana: s.semana,
          ocupacao: Math.round(Math.max(0, Math.min(100, s.ocupacao - 6))),
        }));
      default:
        return evolucaoSemanal;
    }
  }, [period]);

  const derivedOcupacaoPorPeriodo = useMemo(() => {
    switch (period) {
      case "semana":
        return ocupacaoPorPeriodo;
      case "mes":
        return ocupacaoPorPeriodo.map((p) => ({
          ...p,
          ocupacao: Math.round(Math.min(100, p.ocupacao + 2)),
        }));
      case "trimestre":
        return ocupacaoPorPeriodo.map((p) => ({
          ...p,
          ocupacao: Math.round(Math.max(0, p.ocupacao - 3)),
        }));
      case "semestre":
        return ocupacaoPorPeriodo.map((p) => ({
          ...p,
          ocupacao: Math.round(Math.max(0, p.ocupacao - 6)),
        }));
      default:
        return ocupacaoPorPeriodo;
    }
  }, [period]);

  const derivedOcupacaoPorBloco = useMemo(() => {
    switch (period) {
      case "semana":
        return ocupacaoPorBloco;
      case "mes":
        return ocupacaoPorBloco.map((b) => ({
          ...b,
          ocupacao: Math.round(Math.min(100, b.ocupacao + 1)),
        }));
      case "trimestre":
        return ocupacaoPorBloco.map((b) => ({
          ...b,
          ocupacao: Math.round(Math.max(0, b.ocupacao - 2)),
        }));
      case "semestre":
        return ocupacaoPorBloco.map((b) => ({
          ...b,
          ocupacao: Math.round(Math.max(0, b.ocupacao - 5)),
        }));
      default:
        return ocupacaoPorBloco;
    }
  }, [period]);

  const getIconForKpi = (titulo: string) => {
    switch (titulo) {
      case "Taxa de Ocupação Média":
        return TrendingUp;
      case "Horas Ociosas/Semana":
        return Clock;
      case "Conflitos Resolvidos":
        return Users;
      case "Eficiência Geral":
        return BarChart3;
      default:
        return BarChart3;
    }
  };

  const deriveEficiencia = (ocupacao: number) => {
    if (ocupacao >= 80) return "Alta";
    if (ocupacao >= 60) return "Boa";
    return "Baixa";
  };
  // --- KPIs computadas dinamicamente a partir do mockData ---
  // Taxa de Ocupação: usar salasData (ocupacao / capacidade)
  const totalCapacidade = (salasData || []).reduce(
    (s, r) => s + (r.capacidade || 0),
    0
  );
  const totalOcupacao = (salasData || []).reduce(
    (s, r) => s + (r.ocupacao || 0),
    0
  );
  const taxaOcupacao =
    totalCapacidade > 0
      ? Math.round((totalOcupacao / totalCapacidade) * 100)
      : 0;

  // Horas Ociosas/Semana: somar horasOciosas de salasSubutilizadas
  const horasOciosasSemana = (salasSubutilizadas || []).reduce(
    (s, r) => s + (r.horasOciosas || 0),
    0
  );

  // Conflitos Resolvidos / Detectados: contar conflitos em resultadoAlocacao + recentActivity
  const conflitosFromResultados = (resultadoAlocacao || []).reduce(
    (s, r) => s + (r.conflitos?.length || 0),
    0
  );
  const conflitosFromActivity = (recentActivity || []).filter(
    (a) => a.type === "conflict"
  ).length;
  const conflitosDetectados = conflitosFromResultados + conflitosFromActivity;

  // Eficiência Geral: média de 'score' em resultadoAlocacao
  const scores = (resultadoAlocacao || [])
    .map((r) => r.score)
    .filter((v) => typeof v === "number");
  const eficienciaGeral = scores.length
    ? Math.round(scores.reduce((s, v) => s + v, 0) / scores.length)
    : 0;

  const computedKpis = [
    {
      titulo: "Taxa de Ocupação Média",
      valor: `${taxaOcupacao}%`,
      variacao: "",
      tendencia: "",
      descricao: "Baseado nas salas cadastradas",
    },
    {
      titulo: "Horas Ociosas/Semana",
      valor: `${horasOciosasSemana}h`,
      variacao: "",
      tendencia: "",
      descricao: "Soma das horas ociosas das salas subutilizadas",
    },
    {
      titulo: "Conflitos Resolvidos",
      valor: String(conflitosDetectados),
      variacao: "",
      tendencia: "",
      descricao: "Conflitos detectados em alocações e atividade recente",
    },
    {
      titulo: "Eficiência Geral",
      valor: `${eficienciaGeral}%`,
      variacao: "",
      tendencia:
        eficienciaGeral >= 80
          ? "positive"
          : eficienciaGeral >= 60
          ? "neutral"
          : "negative",
      descricao: "Média dos scores do alocador",
    },
  ];
  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Relatórios e Analytics
            </h1>
            <p className="text-muted-foreground">
              Análise detalhada da ocupação e utilização das salas
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Select value={period} onValueChange={(v) => setPeriod(v)}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Período do relatório" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="semana">Última Semana</SelectItem>
                <SelectItem value="mes">Último Mês</SelectItem>
                <SelectItem value="trimestre">Último Trimestre</SelectItem>
                <SelectItem value="semestre">Semestre Atual</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
          </div>
        </div>

        {/* KPIs Principais */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {computedKpis.map((kpi) => {
            const Icon = getIconForKpi(kpi.titulo);
            return (
              <Card key={kpi.titulo} className="kpi-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="kpi-label">{kpi.titulo}</p>
                      <p className="kpi-value">{kpi.valor}</p>
                      <p className={`kpi-trend ${kpi.tendencia}`}>
                        {kpi.variacao}
                      </p>
                    </div>
                    <div className="bg-primary/10 text-primary p-3 rounded-lg flex-shrink-0">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {kpi.descricao}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Gráficos Principais */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Ocupação por Bloco */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building2 className="h-5 w-5 mr-2" />
                Ocupação por Bloco
              </CardTitle>
              <CardDescription>
                Comparativo de utilização entre os blocos do campus
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {derivedOcupacaoPorBloco.map((bloco) => (
                  <div key={bloco.bloco} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{bloco.bloco}</span>
                      <span>{bloco.ocupacao}% ocupado</span>
                    </div>
                    <div className="w-full bg-neutral-200 rounded-full h-3">
                      <div
                        className="bg-primary h-3 rounded-full transition-all"
                        style={{ width: `${bloco.ocupacao}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{bloco.salas} salas</span>
                      <span>
                        {bloco.utilizacao}/{bloco.capacidade} pessoas
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Ocupação por Período */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                Ocupação por Período
              </CardTitle>
              <CardDescription>
                Distribuição das aulas ao longo do dia
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {derivedOcupacaoPorPeriodo.map((periodo) => (
                  <div
                    key={periodo.periodo}
                    className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{periodo.periodo}</p>
                      <p className="text-sm text-muted-foreground">
                        {periodo.horas}h em período
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">{periodo.ocupacao}%</p>
                      <p
                        className={`text-xs ${
                          deriveEficiencia(periodo.ocupacao) === "Alta"
                            ? "text-accent"
                            : deriveEficiencia(periodo.ocupacao) === "Boa"
                            ? "text-primary"
                            : "text-warning"
                        }`}
                      >
                        {deriveEficiencia(periodo.ocupacao)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Evolução Semanal e Salas Subutilizadas */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Evolução Semanal */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Evolução da Ocupação
              </CardTitle>
              <CardDescription>
                Tendência de ocupação das últimas 5 semanas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="h-48 flex items-end justify-between space-x-2">
                  {derivedEvolucao.map((item, index) => (
                    <div
                      key={item.semana}
                      className="flex flex-col items-center space-y-2 flex-1"
                    >
                      <div
                        className="w-full bg-gradient-primary rounded-t"
                        style={{ height: `${(item.ocupacao / 100) * 160}px` }}
                      />
                      <span className="text-xs font-medium">
                        {item.ocupacao}%
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {item.semana}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salas Subutilizadas */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                Salas Subutilizadas
              </CardTitle>
              <CardDescription>
                Salas com baixa ocupação que podem ser otimizadas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {salasSubutilizadas.map((sala) => (
                  <div
                    key={sala.sala}
                    className="space-y-2 p-3 bg-warning/5 border border-warning/20 rounded-lg"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-sm">{sala.sala}</p>
                        <p className="text-xs text-muted-foreground">
                          Cap: {sala.capacidade} pessoas
                        </p>
                      </div>
                      <span className="text-xs bg-warning/20 text-warning px-2 py-1 rounded-full">
                        {sala.ocupacao}%
                      </span>
                    </div>
                    <div className="w-full bg-neutral-200 rounded-full h-1.5">
                      <div
                        className="bg-warning h-1.5 rounded-full"
                        style={{ width: `${sala.ocupacao}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {sala.horasOciosas}h ociosas/semana
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Insights e Recomendações removed as requested */}

        {/* Exportar Relatórios */}
        <Card>
          <CardHeader>
            <CardTitle>Exportar Dados</CardTitle>
            <CardDescription>
              Baixe relatórios detalhados para apresentação
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-16 flex-col space-y-1">
                <Download className="h-5 w-5" />
                <span className="text-sm">Relatório Completo</span>
              </Button>
              <Button variant="outline" className="h-16 flex-col space-y-1">
                <BarChart3 className="h-5 w-5" />
                <span className="text-sm">Gráficos PNG</span>
              </Button>
              <Button variant="outline" className="h-16 flex-col space-y-1">
                <Calendar className="h-5 w-5" />
                <span className="text-sm">Calendário PDF</span>
              </Button>
              <Button variant="outline" className="h-16 flex-col space-y-1">
                <Users className="h-5 w-5" />
                <span className="text-sm">Dados Excel</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
