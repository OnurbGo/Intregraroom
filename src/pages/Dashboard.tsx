import { Layout } from "@/components/Layout/Layout";
import {
  recentActivity,
  occupancyHeatmap,
  salasDisponiveis,
  salasSubutilizadas,
  salasData,
  resultadoAlocacao,
  turmasPendentes,
  evolucaoSemanal,
} from "@/data/mockData";
import { useNavigate } from "react-router-dom";
import { useMemo } from "react";
import {
  Calendar,
  MapPin,
  Users,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Building2,
  Clock,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function Dashboard() {
  const navigate = useNavigate();
  const getIconForKpi = (title: string) => {
    switch (title) {
      case "Taxa de Ocupação":
        return TrendingUp;
      case "Salas Livres Agora":
        return MapPin;
      case "Conflitos Detectados":
        return AlertTriangle;
      case "Turmas Ativas":
        return Users;
      case "Horas Ociosas/Semana":
        return Clock;
      // 'Eficiência Geral' removed from KPIs
      default:
        return TrendingUp;
    }
  };
  // ----- Cálculos dinâmicos de KPIs (a partir do mockData) -----
  // 1) Taxa de Ocupação: usar salasData (ocupacao / capacidade)
  // Computações de KPIs centralizadas e memorizadas
  const {
    taxaOcupacao,
    salasLivresAgora,
    horasOciosasSemana,
    conflitosDetectados,
    ocupacaoChange,
  } = useMemo(() => {
    // 1) Taxa de Ocupação: usar salasData (ocupacao / capacidade)
    const totalCapacidade = salasData.reduce(
      (s, r) => s + (r.capacidade || 0),
      0
    );
    const totalOcupacao = salasData.reduce((s, r) => s + (r.ocupacao || 0), 0);
    const taxaOcupacao =
      totalCapacidade > 0
        ? Math.round((totalOcupacao / totalCapacidade) * 100)
        : 0;

    // 2) Salas Livres Agora: contar exatamente como em `Salas.tsx` (fonte: `salasData`)
    // Contagem de salas com status 'available'
    const salasLivresAgora = salasData.filter(
      (s) => s.status === "available"
    ).length;

    // 3) Horas Ociosas/Semana: somar horasOciosas de salasSubutilizadas (mock)
    const horasOciosasSemana = salasSubutilizadas.reduce(
      (s, r) => s + (r.horasOciosas || 0),
      0
    );

    // 4) Conflitos Detectados: contar conflitos em resultadoAlocacao + recentActivity conflicts
    const conflitosFromResultados = resultadoAlocacao.reduce(
      (s, r) => s + (r.conflitos?.length || 0),
      0
    );
    const conflitosFromActivity = recentActivity.filter(
      (a) => a.type === "conflict"
    ).length;
    const conflitosDetectados = conflitosFromResultados + conflitosFromActivity;

    // 5) (Eficiência Geral removida) -- não calculamos mais aqui

    // opcional: calcular variação da ocupação usando evolucaoSemanal (se disponível)
    let ocupacaoChange = "";
    try {
      // evolucaoSemanal pode não estar importada; se existir no mockData, usamos
      // @ts-ignore
      if (
        typeof evolucaoSemanal !== "undefined" &&
        Array.isArray(evolucaoSemanal) &&
        evolucaoSemanal.length >= 2
      ) {
        // @ts-ignore
        const last = evolucaoSemanal[evolucaoSemanal.length - 1].ocupacao;
        // @ts-ignore
        const prev = evolucaoSemanal[evolucaoSemanal.length - 2].ocupacao;
        const diff = Math.round(last - prev);
        ocupacaoChange = diff > 0 ? `+${diff}%` : diff < 0 ? `${diff}%` : `0%`;
      }
    } catch (e) {
      ocupacaoChange = "";
    }

    return {
      taxaOcupacao,
      salasLivresAgora,
      horasOciosasSemana,
      conflitosDetectados,
      ocupacaoChange,
    };
  }, [
    salasData,
    salasDisponiveis,
    salasSubutilizadas,
    resultadoAlocacao,
    recentActivity,
  ]);

  const computedKpis = [
    {
      title: "Taxa de Ocupação",
      value: `${taxaOcupacao}%`,
      change: ocupacaoChange,
      trend: "",
      description: "Baseado nas salas cadastradas",
    },
    {
      title: "Salas Livres Agora",
      value: String(salasLivresAgora),
      change: "",
      trend: "",
      description: "Salas marcadas como disponíveis",
    },
    {
      title: "Horas Ociosas/Semana",
      value: `${horasOciosasSemana}h`,
      change: "",
      trend: "",
      description: "Soma de horas ociosas das salas subutilizadas",
    },
    {
      title: "Conflitos Detectados",
      value: String(conflitosDetectados),
      change: "",
      trend: "neutral",
      description:
        "Conflitos encontrados nas recomendações e atividades recentes",
    },
    // 'Eficiência Geral' removed per request
  ];

  return (
    <Layout>
      <div className="p-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">
              Visão geral do sistema de ensalamento
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-sm text-muted-foreground">
              <Clock className="inline h-4 w-4 mr-1" />
              Atualizado às 11:30
            </div>
          </div>
        </div>

        {/* KPI Cards (dinâmicos a partir dos dados mock) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {computedKpis.map((kpi) => {
            const Icon = getIconForKpi(kpi.title);
            return (
              <Card key={kpi.title} className="kpi-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="kpi-label">{kpi.title}</p>
                      <p className="kpi-value">{kpi.value}</p>
                      <p className={`kpi-trend ${kpi.trend}`}>{kpi.change}</p>
                    </div>
                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {kpi.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
            <CardDescription>
              Acesse as principais funcionalidades do sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button
                variant="outline"
                className="h-20 flex-col space-y-2"
                onClick={() => navigate("/salas")}
              >
                <MapPin className="h-5 w-5" />
                <span className="text-sm">Gerenciar Salas</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col space-y-2"
                onClick={() => navigate("/turmas")}
              >
                <Users className="h-5 w-5" />
                <span className="text-sm">Alocar Turmas</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col space-y-2"
                onClick={() => navigate("/calendario")}
              >
                <Calendar className="h-5 w-5" />
                <span className="text-sm">Ver Calendário</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col space-y-2"
                onClick={() => navigate("/alocador")}
              >
                <AlertTriangle className="h-5 w-5" />
                <span className="text-sm">Alocador Automático</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
