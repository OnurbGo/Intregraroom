import { useState, useMemo } from "react";
import { Layout } from "@/components/Layout/Layout";
import { salasData } from "@/data/mockData";
import {
  MapPin,
  Search,
  Filter,
  Plus,
  Users,
  Projector,
  AirVent,
  Wifi,
  Edit,
  MoreHorizontal,
  Building2,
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
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const getRecursoIcon = (recurso: string) => {
  switch (recurso.toLowerCase()) {
    case "projetor":
      return Projector;
    case "ar condicionado":
      return AirVent;
    case "wi-fi":
      return Wifi;
    default:
      return Users;
  }
};

export default function Salas() {
  const [searchTerm, setSearchTerm] = useState("");
  // keep a local copy of rooms so UI edits/updates can modify them and summaries stay in sync
  const [rooms, setRooms] = useState(salasData);
  const [selectedSala, setSelectedSala] = useState<
    (typeof salasData)[0] | null
  >(null);
  // new room modal state
  const [isNewRoomOpen, setIsNewRoomOpen] = useState(false);
  const [newRoom, setNewRoom] = useState({
    nome: "",
    predio: "",
    andar: "",
    capacidade: "",
    status: "available",
    proximaAula: "",
  });

  const handleSearch = (term: string) => {
    // only update the search term; filtered list is derived from `rooms` and `searchTerm`
    setSearchTerm(term);
  };

  // derive filteredSalas from the current rooms and searchTerm so counts always reflect latest state
  const filteredSalas = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return rooms;
    return rooms.filter(
      (sala) =>
        sala.nome.toLowerCase().includes(term) ||
        sala.predio.toLowerCase().includes(term)
    );
  }, [rooms, searchTerm]);

  // Summary counts derived from the currently filtered set
  const totalCount = filteredSalas.length;
  const availableCount = filteredSalas.filter(
    (s) => s.status === "available"
  ).length;
  const occupiedCount = filteredSalas.filter(
    (s) => s.status === "occupied"
  ).length;
  const maintenanceCount = filteredSalas.filter(
    (s) => s.status === "maintenance"
  ).length;

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Gerenciar Salas
            </h1>
            <p className="text-muted-foreground">
              Visualize e gerencie todas as salas do campus
            </p>
          </div>
          <Button
            className="bg-gradient-primary hover:bg-primary-hover"
            onClick={() => setIsNewRoomOpen(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Nova Sala
          </Button>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar por nome ou prédio..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                />
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filtros
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Resumo */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-foreground">
                {totalCount}
              </div>
              <div className="text-sm text-muted-foreground">
                Total de Salas
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-accent">
                {availableCount}
              </div>
              <div className="text-sm text-muted-foreground">Disponíveis</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-error">
                {occupiedCount}
              </div>
              <div className="text-sm text-muted-foreground">Ocupadas</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-warning">
                {maintenanceCount}
              </div>
              <div className="text-sm text-muted-foreground">Manutenção</div>
            </CardContent>
          </Card>
        </div>

        {/* Salas Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredSalas.map((sala) => (
            <Card
              key={sala.id}
              className="room-card cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedSala(sala)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{sala.nome}</CardTitle>
                    <CardDescription>
                      {sala.predio} - {sala.andar}
                    </CardDescription>
                  </div>
                  <StatusBadge status={sala.status}>
                    {sala.status === "available"
                      ? "Livre"
                      : sala.status === "occupied"
                      ? "Ocupada"
                      : "Manutenção"}
                  </StatusBadge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Capacidade */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Capacidade</span>
                  </div>
                  <span className="font-medium">{sala.capacidade} pessoas</span>
                </div>

                {/* Ocupação atual */}
                <div className="flex items-center justify-between">
                  <span className="text-sm">Ocupação atual</span>
                  <span className="font-medium">{sala.ocupacao}%</span>
                </div>
                <div className="w-full bg-neutral-200 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${sala.ocupacao}%` }}
                  ></div>
                </div>

                {/* Próxima aula */}
                <div className="pt-2 border-t border-neutral-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Próxima aula:</span>
                    <span className="font-medium">{sala.proximaAula}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Nenhuma sala encontrada */}
        {filteredSalas.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">
                Nenhuma sala encontrada
              </h3>
              <p className="text-muted-foreground">
                Tente ajustar os filtros de busca ou adicionar uma nova sala.
              </p>
              <Button className="mt-4" variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Nova Sala
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Modal de Detalhes da Sala */}
        {/* Modal de Nova Sala */}
        <Dialog
          open={isNewRoomOpen}
          onOpenChange={(open) => setIsNewRoomOpen(open)}
        >
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl">
                Adicionar Nova Sala
              </DialogTitle>
              <DialogDescription>
                Preencha os dados abaixo para criar uma nova sala (salvar é
                apenas demonstrativo).
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground">Nome</label>
                <Input
                  value={newRoom.nome}
                  onChange={(e) =>
                    setNewRoom({ ...newRoom, nome: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Prédio</label>
                <Input
                  value={newRoom.predio}
                  onChange={(e) =>
                    setNewRoom({ ...newRoom, predio: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground">Andar</label>
                  <Input
                    value={newRoom.andar}
                    onChange={(e) =>
                      setNewRoom({ ...newRoom, andar: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">
                    Capacidade
                  </label>
                  <Input
                    value={newRoom.capacidade}
                    onChange={(e) =>
                      setNewRoom({ ...newRoom, capacidade: e.target.value })
                    }
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">
                  Próxima Aula
                </label>
                <Input
                  value={newRoom.proximaAula}
                  onChange={(e) =>
                    setNewRoom({ ...newRoom, proximaAula: e.target.value })
                  }
                />
              </div>
              <div className="flex gap-3 pt-4 border-t">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsNewRoomOpen(false)}
                >
                  Cancelar
                </Button>
                <Button
                  className="flex-1 bg-gradient-primary hover:bg-primary-hover"
                  onClick={() => {
                    // demo save: log the new room and close modal. No persistence implemented.
                    console.log("Salvar nova sala (demo):", newRoom);
                    setIsNewRoomOpen(false);
                    // reset form
                    setNewRoom({
                      nome: "",
                      predio: "",
                      andar: "",
                      capacidade: "",
                      status: "available",
                      proximaAula: "",
                    });
                  }}
                >
                  Salvar Sala
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
        <Dialog
          open={!!selectedSala}
          onOpenChange={() => setSelectedSala(null)}
        >
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl flex items-center">
                <Building2 className="h-6 w-6 mr-2" />
                {selectedSala?.nome}
              </DialogTitle>
              <DialogDescription>
                {selectedSala?.predio} - {selectedSala?.andar}
              </DialogDescription>
            </DialogHeader>

            {selectedSala && (
              <div className="space-y-6">
                {/* Status e Capacidade */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      Status Atual
                    </p>
                    <StatusBadge status={selectedSala.status}>
                      {selectedSala.status === "available"
                        ? "Livre"
                        : selectedSala.status === "occupied"
                        ? "Ocupada"
                        : "Manutenção"}
                    </StatusBadge>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Capacidade</p>
                    <p className="text-2xl font-bold">
                      {selectedSala.capacidade} pessoas
                    </p>
                  </div>
                </div>

                {/* Ocupação */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <p className="text-sm text-muted-foreground">
                      Ocupação Atual
                    </p>
                    <p className="text-sm font-medium">
                      {selectedSala.ocupacao}%
                    </p>
                  </div>
                  <div className="w-full bg-neutral-200 rounded-full h-3">
                    <div
                      className="bg-primary h-3 rounded-full transition-all"
                      style={{ width: `${selectedSala.ocupacao}%` }}
                    />
                  </div>
                </div>

                {/* Próxima Aula */}
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Próxima Aula</p>
                  <p className="text-lg font-medium">
                    {selectedSala.proximaAula}
                  </p>
                </div>

                {/* Última Manutenção */}
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Última Manutenção
                  </p>
                  <p className="text-lg">{selectedSala.ultimaManutencao}</p>
                </div>

                {/* Ações */}
                <div className="flex gap-3 pt-4 border-t">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setSelectedSala(null)}
                  >
                    Fechar
                  </Button>
                  <Button className="flex-1 bg-gradient-primary hover:bg-primary-hover">
                    <Edit className="h-4 w-4 mr-2" />
                    Editar Sala
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}
