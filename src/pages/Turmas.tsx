import { useState } from "react";
import { Layout } from "@/components/Layout/Layout";
import { turmasData, salasDisponiveis } from "@/data/mockData";
import {
  Users,
  Search,
  Filter,
  Plus,
  MapPin,
  Clock,
  GraduationCap,
  User,
  Calendar,
  Edit,
  Trash2,
  X,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const getStatusColor = (status: string) => {
  switch (status) {
    case "alocada":
      return "bg-accent/10 text-accent border-accent/20";
    case "pendente":
      return "bg-warning/10 text-warning border-warning/20";
    case "conflito":
      return "bg-error/10 text-error border-error/20";
    default:
      return "bg-neutral-100 text-neutral-600 border-neutral-200";
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "alocada":
      return "Alocada";
    case "pendente":
      return "Pendente";
    case "conflito":
      return "Conflito";
    default:
      return status;
  }
};

export default function Turmas() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredTurmas, setFilteredTurmas] = useState(turmasData);
  const [filterStatus, setFilterStatus] = useState("todos");
  const [filterCurso, setFilterCurso] = useState("todos");
  const [filterPeriodo, setFilterPeriodo] = useState("todos");
  const [editingTurma, setEditingTurma] = useState<any>(null);
  const [selectedSala, setSelectedSala] = useState("");
  const [showAlocarModal, setShowAlocarModal] = useState(false);
  const [novaAlocacao, setNovaAlocacao] = useState({
    curso: "",
    horario: "",
    professor: "",
    turma: "",
    sala: "",
  });
  // new-turma modal state (demo)
  const [showNovaTurmaModal, setShowNovaTurmaModal] = useState(false);
  const [novaTurma, setNovaTurma] = useState({
    codigo: "",
    disciplina: "",
    curso: "",
    professor: "",
    alunos: "",
    horario: "",
  });

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    applyFilters(term, filterStatus, filterCurso, filterPeriodo);
  };

  const handleFilterStatus = (value: string) => {
    setFilterStatus(value);
    applyFilters(searchTerm, value, filterCurso, filterPeriodo);
  };

  const handleFilterCurso = (value: string) => {
    setFilterCurso(value);
    applyFilters(searchTerm, filterStatus, value, filterPeriodo);
  };

  const handleFilterPeriodo = (value: string) => {
    setFilterPeriodo(value);
    applyFilters(searchTerm, filterStatus, filterCurso, value);
  };

  const applyFilters = (
    search: string,
    status: string,
    curso: string,
    periodo: string
  ) => {
    let filtered = turmasData;

    if (search) {
      filtered = filtered.filter(
        (turma) =>
          turma.codigo.toLowerCase().includes(search.toLowerCase()) ||
          turma.disciplina.toLowerCase().includes(search.toLowerCase()) ||
          turma.curso.toLowerCase().includes(search.toLowerCase()) ||
          turma.professor.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (status !== "todos") {
      filtered = filtered.filter((turma) => turma.status === status);
    }

    if (curso !== "todos") {
      filtered = filtered.filter((turma) => turma.curso === curso);
    }

    if (periodo !== "todos") {
      filtered = filtered.filter((turma) => turma.periodo === periodo);
    }

    setFilteredTurmas(filtered);
  };

  const cursosUnicos = Array.from(new Set(turmasData.map((t) => t.curso)));

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Gerenciar Turmas
            </h1>
            <p className="text-muted-foreground">
              Visualize e gerencie todas as turmas do semestre
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowAlocarModal(true)}>
              <Calendar className="h-4 w-4 mr-2" />
              Alocar Turmas
            </Button>
            <Button
              className="bg-gradient-primary hover:bg-primary-hover"
              onClick={() => setShowNovaTurmaModal(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Nova Turma
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar por código, disciplina, curso ou professor..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Select value={filterStatus} onValueChange={handleFilterStatus}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos os Status</SelectItem>
                    <SelectItem value="alocada">Alocada</SelectItem>
                    <SelectItem value="pendente">Pendente</SelectItem>
                    <SelectItem value="conflito">Conflito</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filterCurso} onValueChange={handleFilterCurso}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Curso" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos os Cursos</SelectItem>
                    {cursosUnicos.map((curso) => (
                      <SelectItem key={curso} value={curso}>
                        {curso}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select
                  value={filterPeriodo}
                  onValueChange={handleFilterPeriodo}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Período" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos os Períodos</SelectItem>
                    <SelectItem value="Manhã">Manhã</SelectItem>
                    <SelectItem value="Tarde">Tarde</SelectItem>
                    <SelectItem value="Noite">Noite</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resumo */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-foreground">
                {turmasData.length}
              </div>
              <div className="text-sm text-muted-foreground">
                Total de Turmas
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-accent">
                {turmasData.filter((t) => t.status === "alocada").length}
              </div>
              <div className="text-sm text-muted-foreground">Alocadas</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-warning">
                {turmasData.filter((t) => t.status === "pendente").length}
              </div>
              <div className="text-sm text-muted-foreground">Pendentes</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-error">0</div>
              <div className="text-sm text-muted-foreground">Conflitos</div>
            </CardContent>
          </Card>
        </div>

        {/* Turmas Table */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Turmas</CardTitle>
            <CardDescription>
              Todas as turmas cadastradas no semestre atual
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Disciplina</th>
                    <th>Curso</th>
                    <th>Professor</th>
                    <th>Alunos</th>
                    <th>Horário</th>
                    <th>Sala</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTurmas.map((turma) => (
                    <tr key={turma.id}>
                      <td className="font-mono font-medium">{turma.codigo}</td>
                      <td className="font-medium">{turma.disciplina}</td>
                      <td>
                        <div className="flex items-center space-x-2">
                          <GraduationCap className="h-4 w-4 text-muted-foreground" />
                          <span>{turma.curso}</span>
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span>{turma.professor}</span>
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{turma.alunos}</span>
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{turma.horario}</span>
                        </div>
                      </td>
                      <td>
                        {turma.salaAlocada ? (
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-accent" />
                            <span className="text-sm font-medium">
                              {turma.salaAlocada}
                            </span>
                          </div>
                        ) : (
                          <span className="text-sm text-muted-foreground">
                            Não alocada
                          </span>
                        )}
                      </td>
                      <td>
                        <Badge className={getStatusColor(turma.status)}>
                          {getStatusText(turma.status)}
                        </Badge>
                      </td>
                      <td>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setEditingTurma(turma)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-error hover:text-error"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Nenhuma turma encontrada */}
        {filteredTurmas.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">
                Nenhuma turma encontrada
              </h3>
              <p className="text-muted-foreground">
                Tente ajustar os filtros de busca ou adicionar uma nova turma.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Modal de Edição */}
        <Dialog
          open={!!editingTurma}
          onOpenChange={() => setEditingTurma(null)}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Editar Turma - {editingTurma?.codigo}</DialogTitle>
              <DialogDescription>
                Selecione uma sala disponível para realocar esta turma
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Disciplina</Label>
                <p className="text-sm font-medium">
                  {editingTurma?.disciplina}
                </p>
              </div>
              <div className="space-y-2">
                <Label>Professor</Label>
                <p className="text-sm">{editingTurma?.professor}</p>
              </div>
              <div className="space-y-2">
                <Label>Alunos</Label>
                <p className="text-sm">{editingTurma?.alunos} alunos</p>
              </div>
              <div className="space-y-2">
                <Label>Sala Atual</Label>
                <p className="text-sm">
                  {editingTurma?.salaAlocada || "Não alocada"}
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="sala">Nova Sala</Label>
                <Select value={selectedSala} onValueChange={setSelectedSala}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione uma sala disponível" />
                  </SelectTrigger>
                  <SelectContent>
                    {salasDisponiveis
                      .filter(
                        (s) =>
                          s.disponivel || s.id === editingTurma?.salaAlocada
                      )
                      .map((sala) => (
                        <SelectItem key={sala.id} value={sala.id}>
                          {sala.nome} - Cap: {sala.capacidade}{" "}
                          {!sala.disponivel && "(Atual)"}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setEditingTurma(null)}>
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  // Mock: salvar alterações
                  setEditingTurma(null);
                  setSelectedSala("");
                }}
              >
                Salvar Alterações
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Modal de Nova Turma (demo) */}
        <Dialog open={showNovaTurmaModal} onOpenChange={setShowNovaTurmaModal}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nova Turma</DialogTitle>
              <DialogDescription>
                Preencha os dados para criar uma nova turma (demo, sem
                persistência).
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Codigo</Label>
                <Input
                  value={novaTurma.codigo}
                  onChange={(e) =>
                    setNovaTurma({ ...novaTurma, codigo: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Disciplina</Label>
                <Input
                  value={novaTurma.disciplina}
                  onChange={(e) =>
                    setNovaTurma({ ...novaTurma, disciplina: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Curso</Label>
                <Select
                  value={novaTurma.curso}
                  onValueChange={(v) =>
                    setNovaTurma({ ...novaTurma, curso: v })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o curso" />
                  </SelectTrigger>
                  <SelectContent>
                    {cursosUnicos.map((curso) => (
                      <SelectItem key={curso} value={curso}>
                        {curso}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Professor</Label>
                <Input
                  value={novaTurma.professor}
                  onChange={(e) =>
                    setNovaTurma({ ...novaTurma, professor: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Alunos</Label>
                  <Input
                    value={novaTurma.alunos}
                    onChange={(e) =>
                      setNovaTurma({ ...novaTurma, alunos: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Horário</Label>
                  <Input
                    value={novaTurma.horario}
                    onChange={(e) =>
                      setNovaTurma({ ...novaTurma, horario: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button
                variant="outline"
                onClick={() => setShowNovaTurmaModal(false)}
              >
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  console.log("Nova turma (demo):", novaTurma);
                  setShowNovaTurmaModal(false);
                  setNovaTurma({
                    codigo: "",
                    disciplina: "",
                    curso: "",
                    professor: "",
                    alunos: "",
                    horario: "",
                  });
                }}
              >
                Criar Turma
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Modal de Alocar Turmas */}
        <Dialog open={showAlocarModal} onOpenChange={setShowAlocarModal}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Alocar Nova Turma</DialogTitle>
              <DialogDescription>
                Preencha as informações da turma para criar uma nova alocação
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="curso">Curso</Label>
                <Select
                  value={novaAlocacao.curso}
                  onValueChange={(v) =>
                    setNovaAlocacao({ ...novaAlocacao, curso: v })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o curso" />
                  </SelectTrigger>
                  <SelectContent>
                    {cursosUnicos.map((curso) => (
                      <SelectItem key={curso} value={curso}>
                        {curso}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="horario">Horário</Label>
                <Input
                  id="horario"
                  placeholder="Ex: Seg 08:00-10:00"
                  value={novaAlocacao.horario}
                  onChange={(e) =>
                    setNovaAlocacao({
                      ...novaAlocacao,
                      horario: e.target.value,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="professor">Professor</Label>
                <Input
                  id="professor"
                  placeholder="Nome do professor"
                  value={novaAlocacao.professor}
                  onChange={(e) =>
                    setNovaAlocacao({
                      ...novaAlocacao,
                      professor: e.target.value,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="turma">Turma</Label>
                <Input
                  id="turma"
                  placeholder="Ex: 4º A"
                  value={novaAlocacao.turma}
                  onChange={(e) =>
                    setNovaAlocacao({ ...novaAlocacao, turma: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sala-alocacao">Sala</Label>
                <Select
                  value={novaAlocacao.sala}
                  onValueChange={(v) =>
                    setNovaAlocacao({ ...novaAlocacao, sala: v })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a sala" />
                  </SelectTrigger>
                  <SelectContent>
                    {salasDisponiveis
                      .filter((s) => s.disponivel)
                      .map((sala) => (
                        <SelectItem key={sala.id} value={sala.id}>
                          {sala.nome} - Capacidade: {sala.capacidade}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button
                variant="outline"
                onClick={() => setShowAlocarModal(false)}
              >
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  // Mock: criar alocação
                  setShowAlocarModal(false);
                  setNovaAlocacao({
                    curso: "",
                    horario: "",
                    professor: "",
                    turma: "",
                    sala: "",
                  });
                }}
              >
                Alocar Turma
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}
