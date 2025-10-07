import { toast } from "@/hooks/use-toast";

interface CalendarEmployee {
  id: string;
  name?: string;
  nombre?: string;
  apellidos?: string;
}

interface Colaborador {
  id: string;
  nombre: string;
  apellidos: string;
  fecha_inicio_contrato?: string;
  tiempo_trabajo_semanal?: number;
  tipo_contrato?: string;
  status: string;
}

export const validateAndCleanCalendarEmployees = (colaboradores: Colaborador[]) => {
  const calendarEmployees: CalendarEmployee[] = JSON.parse(localStorage.getItem('calendar-employees') || '[]');
  const validEmployees: CalendarEmployee[] = [];
  const invalidEmployees: string[] = [];

  calendarEmployees.forEach(calendarEmp => {
    const colaborador = colaboradores.find(c => c.id === calendarEmp.id);
    
    if (!colaborador) {
      invalidEmployees.push(`${calendarEmp.name || calendarEmp.nombre} (no encontrado)`);
      return;
    }

    // Verificar datos obligatorios
    const missingFields = [];
    if (!colaborador.fecha_inicio_contrato) missingFields.push("fecha de inicio de contrato");
    if (!colaborador.tiempo_trabajo_semanal) missingFields.push("tiempo de trabajo semanal");
    if (!colaborador.tipo_contrato) missingFields.push("tipo de contrato");
    if (colaborador.status !== 'activo') missingFields.push("status activo");

    if (missingFields.length > 0) {
      invalidEmployees.push(`${colaborador.nombre} ${colaborador.apellidos} (faltan: ${missingFields.join(", ")})`);
    } else {
      validEmployees.push(calendarEmp);
    }
  });

  // Actualizar localStorage solo con empleados válidos
  if (invalidEmployees.length > 0) {
    localStorage.setItem('calendar-employees', JSON.stringify(validEmployees));
    
    toast({
      title: "Colaboradores removidos del calendario",
      description: `Se removieron ${invalidEmployees.length} colaborador(es) que no cumplían los requisitos: ${invalidEmployees.slice(0, 3).join(", ")}${invalidEmployees.length > 3 ? "..." : ""}`,
      variant: "destructive",
    });

    console.log("=== COLABORADORES REMOVIDOS DEL CALENDARIO ===");
    invalidEmployees.forEach(emp => console.log(`- ${emp}`));
  }

  return { validEmployees, invalidEmployees };
};