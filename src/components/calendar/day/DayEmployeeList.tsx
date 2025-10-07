import { useMemo } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Employee {
  id: string;
  nombre: string;
  apellidos: string;
  avatar_url?: string;
  email?: string;
}

interface DayEmployeeListProps {
  employees: Employee[];
  searchTerm: string;
}

export function DayEmployeeList({ employees, searchTerm }: DayEmployeeListProps) {
  const filteredEmployees = useMemo(() => {
    if (!searchTerm) return employees;
    
    const term = searchTerm.toLowerCase();
    return employees.filter(emp => 
      emp.nombre.toLowerCase().includes(term) ||
      emp.apellidos.toLowerCase().includes(term) ||
      emp.email?.toLowerCase().includes(term)
    );
  }, [employees, searchTerm]);

  const getInitials = (nombre: string, apellidos: string) => {
    return `${nombre.charAt(0)}${apellidos.charAt(0)}`.toUpperCase();
  };

  return (
    <ScrollArea className="h-full">
      <div className="space-y-1 p-2">
        {filteredEmployees.length === 0 ? (
          <div className="p-4 text-center text-sm text-muted-foreground">
            No se encontraron empleados
          </div>
        ) : (
          filteredEmployees.map((employee) => (
            <div
              key={employee.id}
              className="flex items-center gap-2 h-10 px-2 border-b border-border/30"
            >
              <Avatar className="h-6 w-6 shrink-0">
                <AvatarImage src={employee.avatar_url} alt={employee.nombre} />
                <AvatarFallback className="text-[10px]">
                  {getInitials(employee.nombre, employee.apellidos)}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate">
                  {employee.nombre} {employee.apellidos}
                </p>
              </div>

              {/* Compact badges */}
              <div className="flex gap-1 shrink-0">
                <Badge variant="secondary" className="text-[10px] px-1 py-0 h-4">
                  40h
                </Badge>
                <Badge variant="outline" className="text-[10px] px-1 py-0 h-4">
                  0h
                </Badge>
              </div>
            </div>
          ))
        )}
      </div>
    </ScrollArea>
  );
}
