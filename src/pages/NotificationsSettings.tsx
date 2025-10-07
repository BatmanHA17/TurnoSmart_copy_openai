import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { MessageCircle, Search, MoreHorizontal, HelpCircle } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

// Mock employee data
const mockEmployees = [
  {
    id: "1",
    name: "Balmoa BATMAN",
    location: "GOTHAM",
    team: "Planning",
    email: "callcobatmanuk@gmail.com",
    phone: "+44 7333 998784",
    smsEnabled: true,
    emailEnabled: true,
    active: true
  }
];

export default function NotificationsSettings() {
  const [isActivated, setIsActivated] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [establishmentFilter, setEstablishmentFilter] = useState("todos");
  const [contractFilter, setContractFilter] = useState("curso");
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [employees, setEmployees] = useState(mockEmployees);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Notificaciones SMS | TurnoSmart";
  }, []);

  const handleActivateOption = () => {
    setIsActivated(true);
    toast.success("Opción activada correctamente");
  };

  const handleDeactivate = () => {
    setIsActivated(false);
    setShowDeactivateModal(false);
    toast.success("Envío de horarios por SMS desactivado");
  };

  const handleEmployeeSmsToggle = (employeeId: string, enabled: boolean) => {
    setEmployees(prev => prev.map(emp => 
      emp.id === employeeId ? { ...emp, smsEnabled: enabled } : emp
    ));
    toast.success(enabled ? "SMS activado para el empleado" : "SMS desactivado para el empleado");
  };

  const handleEmployeeEmailToggle = (employeeId: string, enabled: boolean) => {
    setEmployees(prev => prev.map(emp => 
      emp.id === employeeId ? { ...emp, emailEnabled: enabled } : emp
    ));
    toast.success(enabled ? "Email activado para el empleado" : "Email desactivado para el empleado");
  };

  const handleEmployeeClick = (employeeId: string) => {
    // Navigate to colaboradores page with the specific employee selected
    navigate('/colaboradores', { state: { selectedEmployeeId: employeeId, openPersonalInfo: true } });
  };

  const filteredEmployees = employees.filter(employee => 
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isActivated) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Notificaciones SMS</h1>
          <p className="text-sm text-gray-600">
            Con las notificaciones por SMS, envía a tus empleados los horarios publicados<br />
            y los cambios en los turnos.
          </p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-gray-600" />
              </div>
            </div>
            
            <div className="flex-1">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Compartir horarios por SMS</h3>
              <p className="text-sm text-gray-600 mb-4">
                Descubre el plan People y comparte por SMS con tus empleados los horarios publicados y las modificaciones de los mismos.
              </p>
            </div>
            
            <div className="flex-shrink-0">
              <Button 
                onClick={handleActivateOption}
                className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-4 py-2 text-sm font-medium"
              >
                Activar la opción
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="p-6">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Notificaciones SMS</h1>
            <p className="text-sm text-gray-600">
              Con las notificaciones por SMS, envía a tus empleados los horarios publicados<br />
              y los cambios en los turnos.
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDeactivateModal(true)}
            className="text-gray-600 hover:text-gray-900"
          >
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>

        {/* Filters */}
        <div className="mb-6 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Buscar"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={establishmentFilter} onValueChange={setEstablishmentFilter}>
            <SelectTrigger className="w-60">
              <SelectValue placeholder="Todos los establecimientos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos los establecimientos</SelectItem>
              <SelectItem value="gotham">GOTHAM (3)</SelectItem>
              <SelectItem value="planning2">Planning 2 Cocina</SelectItem>
              <SelectItem value="planning">Planning</SelectItem>
              <SelectItem value="planning-bares">Planning Bares</SelectItem>
            </SelectContent>
          </Select>

          <Select value={contractFilter} onValueChange={setContractFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Contrato en curso" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="curso">Contrato en curso</SelectItem>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="sin-contrato">Sin contrato</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Employee Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empleado/a</TableHead>
                <TableHead>Ubicación</TableHead>
                <TableHead>Equipo</TableHead>
                <TableHead>Correo electrónico</TableHead>
                <TableHead>Teléfono móvil</TableHead>
                <TableHead>Correo electrónico</TableHead>
                <TableHead className="flex items-center gap-1">
                  SMS
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-gray-400" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>También enviamos notificaciones automáticas<br />en la aplicación móvil Combo. Si se envían, el<br />empleado no recibirá ningún SMS.</p>
                    </TooltipContent>
                  </Tooltip>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <button
                        onClick={() => handleEmployeeClick(employee.id)}
                        className="text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        {employee.name}
                      </button>
                    </div>
                  </TableCell>
                  <TableCell>{employee.location}</TableCell>
                  <TableCell>{employee.team}</TableCell>
                  <TableCell>{employee.email}</TableCell>
                  <TableCell>{employee.phone}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                        <span className="text-xs text-teal-600 font-medium">B</span>
                      </div>
                      <Switch
                        checked={employee.emailEnabled}
                        onCheckedChange={(checked) => handleEmployeeEmailToggle(employee.id, checked)}
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={employee.smsEnabled}
                      onCheckedChange={(checked) => handleEmployeeSmsToggle(employee.id, checked)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Deactivate Modal */}
        <Dialog open={showDeactivateModal} onOpenChange={setShowDeactivateModal}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Desactivar el envío de horarios por SMS</DialogTitle>
              <DialogDescription>
                La opción se desactivará para todos sus empleados.<br />
                Atención, los empleados que no tengan un correo electrónico registrado ya no recibirán sus horarios.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowDeactivateModal(false)}>
                Cancelar
              </Button>
              <Button 
                variant="destructive"
                onClick={handleDeactivate}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Desactivar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  );
}