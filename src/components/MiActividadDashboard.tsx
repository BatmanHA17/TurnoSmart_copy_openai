import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, User, Calendar, TrendingUp } from "lucide-react";
import { useOrganizations } from "@/hooks/useOrganizations";
import { useUserRoleCanonical } from "@/hooks/useUserRoleCanonical";
import { EmployeeScheduleView } from "./EmployeeScheduleView";

export function MiActividadDashboard() {
  const { organizations, currentOrganizationName } = useOrganizations();
  const { role } = useUserRoleCanonical();

  // For EMPLOYEE role, show the schedule view
  if (role === "EMPLOYEE") {
    return <EmployeeScheduleView />;
  }
  
  const weekDays = ["LUN 16", "MAR 17", "MIE 18", "JUE 19", "VIE 20", "SÁB 21", "DOM 22"];
  const hoursData = [9, 8, 7, 9, 8, 0, 0]; // Sample data for the bar chart

  const newEmployees = [
    { name: "Bobbie Showman", type: "4 llegadas" },
    { name: "Anton McMartin", type: "" },
    { name: "Leo Messi", type: "" },
    { name: "Spider Spiderman", type: "" }
  ];

  // Role-based configuration (only for non-EMPLOYEE roles)
  const roleConfig = {
    MANAGER: {
      showProductivity: true,
      showTeamMetrics: true,
      showNewEmployees: true,
      showIncompleteProfiles: true,
      showEstablishmentFilter: true,
      title: "Actividad del Equipo"
    },
    DIRECTOR: {
      showProductivity: true,
      showTeamMetrics: true,
      showNewEmployees: true,
      showIncompleteProfiles: true,
      showEstablishmentFilter: true,
      title: "Actividad del Departamento"
    },
    ADMIN: {
      showProductivity: true,
      showTeamMetrics: true,
      showNewEmployees: true,
      showIncompleteProfiles: true,
      showEstablishmentFilter: true,
      title: "Actividad General"
    },
    OWNER: {
      showProductivity: true,
      showTeamMetrics: true,
      showNewEmployees: true,
      showIncompleteProfiles: true,
      showEstablishmentFilter: true,
      title: "Actividad General"
    }
  };

  const config = roleConfig[role || "MANAGER"];

  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-wider">{config.title}</h1>
            <p className="text-sm text-muted-foreground">Semana del lunes 15° sep. al 21° sep. 2025</p>
          </div>
          <Button variant="ghost" size="icon">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        {config.showEstablishmentFilter && (
          <Select defaultValue="todos">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos los establecimientos</SelectItem>
              {organizations.map(org => (
                <SelectItem key={org.id} value={org.id}>{org.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Horas trabajadas */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Horas trabajadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
                    <span>{currentOrganizationName} (56%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span>EXTRAS</span>
                  </div>
                </div>
                
                {/* Bar Chart */}
                <div className="flex items-end justify-between h-32 gap-2">
                  {weekDays.map((day, index) => (
                    <div key={day} className="flex flex-col items-center gap-1 flex-1">
                      <div className="w-full flex flex-col justify-end h-24">
                        {hoursData[index] > 0 && (
                          <div 
                            className="w-full bg-teal-500 rounded-sm"
                            style={{ height: `${(hoursData[index] / 10) * 100}%` }}
                          ></div>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">{day}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Productividad - Only for managers and above */}
          {config.showProductivity && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Productividad</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Ingresos y/o horas trabajadas no reflejados.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Ausencias */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Ausencias</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center py-8">
                No hay ausencias esta semana.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Productividad de la semana - Only for managers and above */}
          {config.showTeamMetrics && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Productividad de la semana <span className="text-sm font-normal text-muted-foreground">(objetivo: 50 €/h)</span></CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-500">56h</div>
                    <div className="text-sm text-muted-foreground">horas trabajadas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-500">0 €/h</div>
                    <div className="text-sm text-muted-foreground">productividad</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}


          {/* Incorporaciones / Bajas del mes - Only for managers and above */}
          {config.showNewEmployees && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Incorporaciones / Bajas del mes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">4 llegadas</span>
                    <span className="text-sm">Ninguna salida</span>
                  </div>
                  <div className="space-y-2">
                    {newEmployees.map((employee, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span>{employee.name}</span>
                        {employee.type && (
                          <Badge variant="secondary" className="text-xs">{employee.type}</Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Registro del personal - Only for managers and above */}
          {config.showIncompleteProfiles && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Registro del personal</CardTitle>
                  <Badge variant="destructive" className="text-xs">1</Badge>
                </div>
                <p className="text-sm text-red-500">1 expediente incompleto</p>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                    <User className="h-4 w-4" />
                  </div>
                  <span className="text-sm">Spider SPIDERMAN</span>
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-500 text-sm mt-2">
                  Ver más información
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Últimas actividades */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Últimas actividades</CardTitle>
            </CardHeader>
            <CardContent>
              <Button variant="link" className="p-0 h-auto text-blue-500 text-sm">
                Ver todas las actividades
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}