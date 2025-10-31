import { useState, useMemo } from "react";
import { Layout } from "@/components/Layout/Layout";
import { aulasData, horariosDisponiveis } from "@/data/mockData";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Filter,
  MapPin,
  Users,
  Clock,
  GraduationCap,
  User,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const diasSemana = [
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
];

const salasUnicas = Array.from(new Set(aulasData.map((a) => a.local))).sort();
const professoresUnicos = Array.from(
  new Set(aulasData.map((a) => a.professor))
).sort();
const cursosUnicos = Array.from(new Set(aulasData.map((a) => a.curso))).sort();

export default function Calendario() {
  const [filtraSala, setFiltraSala] = useState<string | undefined>(undefined);
  const [filtraProfessor, setFiltraProfessor] = useState<string | undefined>(
    undefined
  );
  const [filtraCurso, setFiltraCurso] = useState<string | undefined>(undefined);
  const [selectedAula, setSelectedAula] = useState<any>(null);
  const [weekStart, setWeekStart] = useState<Date>(() => {
    // compute Monday of current week
    const today = new Date();
    const day = today.getDay();
    // getDay(): 0 (Sun) ... 6 (Sat); we want Monday as start
    const diffToMonday = (day + 6) % 7; // 0 for Monday, 1 for Tuesday, ...
    const monday = new Date(today);
    monday.setDate(today.getDate() - diffToMonday);
    monday.setHours(0, 0, 0, 0);
    return monday;
  });

  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const aulasFiltradas = aulasData.filter((aula) => {
    if (filtraSala && aula.local !== filtraSala) return false;
    if (filtraProfessor && aula.professor !== filtraProfessor) return false;
    if (filtraCurso && aula.curso !== filtraCurso) return false;
    return true;
  });

  const weekLabel = useMemo(() => {
    const start = new Date(weekStart);
    const end = new Date(weekStart);
    end.setDate(start.getDate() + 4); // Monday..Friday

    const options: Intl.DateTimeFormatOptions = {
      day: "2-digit",
      month: "short",
      year: "numeric",
    };
    const startStr = start.toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
    });
    const endStr = end.toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    // show like: 18-22 Nov 2024 or single month range
    const startMonth = start.toLocaleDateString(undefined, { month: "short" });
    const endMonth = end.toLocaleDateString(undefined, { month: "short" });
    const startDay = start.getDate();
    const endDay = end.getDate();
    const year = end.getFullYear();
    if (startMonth === endMonth) {
      return `${startDay}-${endDay} ${endMonth} ${year}`;
    }
    return `${startDay} ${startMonth} - ${endDay} ${endMonth} ${year}`;
  }, [weekStart]);

  const goWeek = (deltaDays: number) => {
    const next = new Date(weekStart);
    next.setDate(next.getDate() + deltaDays);
    setWeekStart(next);
  };

  const onDateChange = (isoDate: string | undefined) => {
    // when clearing the date input, isoDate may be an empty string
    if (!isoDate) {
      setSelectedDate(null);
      // reset to current week's Monday
      const today = new Date();
      const day = today.getDay();
      const diffToMonday = (day + 6) % 7;
      const monday = new Date(today);
      monday.setDate(today.getDate() - diffToMonday);
      monday.setHours(0, 0, 0, 0);
      setWeekStart(monday);
      return;
    }

    setSelectedDate(isoDate);
    const d = new Date(isoDate + "T00:00:00");
    const day = d.getDay();
    const diffToMonday = (day + 6) % 7;
    const monday = new Date(d);
    monday.setDate(d.getDate() - diffToMonday);
    monday.setHours(0, 0, 0, 0);
    setWeekStart(monday);
  };

  const getAulasPorDiaHorario = (dia: string, horario: string) => {
    const start = new Date(weekStart);
    const end = new Date(weekStart);
    end.setDate(start.getDate() + 4); // Monday..Friday

    const weekdayMap: Record<string, number> = {
      "segunda-feira": 0,
      "terca-feira": 1,
      "terça-feira": 1,
      "quarta-feira": 2,
      "quinta-feira": 3,
      "sexta-feira": 4,
    };

    // If a date is explicitly selected, show only aulas that have an explicit `data`
    // within the selected week. If no date is selected, keep the recurring fallback
    // behavior (include dated aulas that fall in the week and recurring aulas).
    if (selectedDate) {
      return aulasFiltradas.filter((aula) => {
        if (aula.dia !== dia || aula.horario !== horario) return false;
        // @ts-ignore
        if (!(aula as any).data) return false;
        // parse as local midnight
        const d = new Date((aula as any).data + "T00:00:00");
        return d >= start && d <= end;
      });
    }

    return aulasFiltradas.filter((aula) => {
      if (aula.dia !== dia || aula.horario !== horario) return false;

      // if aula has an explicit date, only show it if inside the selected week
      // expect ISO date like '2025-11-18'
      // @ts-ignore
      if ((aula as any).data) {
        // parse as local midnight
        const d = new Date((aula as any).data + "T00:00:00");
        // compare timestamps
        return d >= start && d <= end;
      }

      // fallback: recurring event — compute the date in the selected week that matches the aula.dia
      const key = aula.dia.toLowerCase();
      const offset = weekdayMap[key];
      if (offset === undefined) return false;
      const d = new Date(start);
      d.setDate(start.getDate() + offset);
      return d >= start && d <= end;
    });
  };

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Calendário Semanal
            </h1>
            <p className="text-muted-foreground">
              Visualização de horários por sala, professor ou curso
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={() => goWeek(-7)}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium px-3">Semana {weekLabel}</span>
            <Button variant="outline" size="sm" onClick={() => goWeek(7)}>
              <ChevronRight className="h-4 w-4" />
            </Button>
            <input
              type="date"
              className="ml-3 p-1 border rounded"
              value={selectedDate ?? ""}
              onChange={(e) => onDateChange(e.target.value)}
            />
          </div>
        </div>

        {/* Filtros */}
        <Card>
          <CardContent className="p-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Filtrar Calendário</span>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Por Sala</Label>
                  <Select
                    value={filtraSala}
                    onValueChange={(value) =>
                      setFiltraSala(value === "all" ? undefined : value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Todas as salas" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas as salas</SelectItem>
                      {salasUnicas.map((sala) => (
                        <SelectItem key={sala} value={sala}>
                          {sala}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Por Professor</Label>
                  <Select
                    value={filtraProfessor}
                    onValueChange={(value) =>
                      setFiltraProfessor(value === "all" ? undefined : value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Todos os professores" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos os professores</SelectItem>
                      {professoresUnicos.map((prof) => (
                        <SelectItem key={prof} value={prof}>
                          {prof}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Por Curso</Label>
                  <Select
                    value={filtraCurso}
                    onValueChange={(value) =>
                      setFiltraCurso(value === "all" ? undefined : value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Todos os cursos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos os cursos</SelectItem>
                      {cursosUnicos.map((curso) => (
                        <SelectItem key={curso} value={curso}>
                          {curso}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {(filtraSala || filtraProfessor || filtraCurso) && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>Filtros ativos:</span>
                  {filtraSala && (
                    <Badge variant="secondary">Sala: {filtraSala}</Badge>
                  )}
                  {filtraProfessor && (
                    <Badge variant="secondary">
                      Professor: {filtraProfessor}
                    </Badge>
                  )}
                  {filtraCurso && (
                    <Badge variant="secondary">Curso: {filtraCurso}</Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setFiltraSala(undefined);
                      setFiltraProfessor(undefined);
                      setFiltraCurso(undefined);
                    }}
                  >
                    Limpar filtros
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Legenda */}
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary/20 border border-primary/30 rounded"></div>
            <span>Aulas Alocadas</span>
          </div>
        </div>

        {/* Calendário */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <CalendarIcon className="h-5 w-5 mr-2" />
              Grade de Horários da Semana
            </CardTitle>
            <CardDescription>
              {filtraSala
                ? `Exibindo horários da sala ${filtraSala}`
                : filtraProfessor
                ? `Exibindo horários do professor ${filtraProfessor}`
                : filtraCurso
                ? `Exibindo horários do curso ${filtraCurso}`
                : "Exibindo todos os horários"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <div className="min-w-[800px]">
                {/* Header */}
                <div className="grid grid-cols-6 gap-1 mb-2">
                  <div className="p-2 font-medium text-sm text-muted-foreground">
                    Horário
                  </div>
                  {diasSemana.map((dia) => (
                    <div
                      key={dia}
                      className="p-2 font-medium text-sm text-center bg-neutral-50 rounded"
                    >
                      {dia.substring(0, 3)}
                    </div>
                  ))}
                </div>

                {/* Horários principais (19:30-21:10 e 21:20-23:00) */}
                <div className="space-y-1">
                  {["19:30 - 21:10", "21:20 - 23:00"].map((horario) => (
                    <div key={horario} className="grid grid-cols-6 gap-1">
                      <div className="p-3 text-sm font-medium text-muted-foreground border rounded bg-neutral-50">
                        {horario}
                      </div>
                      {diasSemana.map((dia) => {
                        const aulas = getAulasPorDiaHorario(dia, horario);
                        return (
                          <div
                            key={`${dia}-${horario}`}
                            className="min-h-[80px] border rounded p-2 bg-white hover:bg-neutral-50 transition-colors"
                          >
                            {aulas.length > 0 ? (
                              <div className="space-y-1">
                                {aulas.map((aula) => (
                                  <div
                                    key={aula.id}
                                    className="calendar-event cursor-pointer"
                                    onClick={() => setSelectedAula(aula)}
                                  >
                                    <div className="font-medium text-xs">
                                      {aula.disciplina.substring(0, 25)}...
                                    </div>
                                    <div className="text-xs opacity-75 mt-1">
                                      {aula.local} • {aula.quantidade} alunos
                                    </div>
                                    <div className="text-xs opacity-75">
                                      {aula.professor.split(" ")[0]}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="text-xs text-muted-foreground text-center py-4">
                                Livre
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resumo */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-foreground">
                {aulasFiltradas.length}
              </div>
              <div className="text-sm text-muted-foreground">
                Aulas Filtradas
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-accent">
                {salasUnicas.length}
              </div>
              <div className="text-sm text-muted-foreground">Salas em Uso</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">
                {professoresUnicos.length}
              </div>
              <div className="text-sm text-muted-foreground">Professores</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-info">
                {cursosUnicos.length}
              </div>
              <div className="text-sm text-muted-foreground">Cursos</div>
            </CardContent>
          </Card>
        </div>

        {/* Modal de Detalhes da Aula */}
        {selectedAula && (
          <>
            <div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setSelectedAula(null)}
            />
            <Card className="fixed inset-x-4 top-20 z-50 shadow-modal max-w-md mx-auto">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{selectedAula.disciplina}</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedAula(null)}
                  >
                    ×
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <GraduationCap className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    {selectedAula.curso} - {selectedAula.turma}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{selectedAula.professor}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Sala {selectedAula.local}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    {selectedAula.dia}, {selectedAula.horario}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    {selectedAula.quantidade} alunos matriculados
                  </span>
                </div>
                <div className="flex space-x-2 pt-4">
                  <Button size="sm" variant="outline" className="flex-1">
                    Editar
                  </Button>
                  <Button size="sm" className="flex-1">
                    Realocar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </Layout>
  );
}
