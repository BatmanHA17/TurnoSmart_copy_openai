import { useState, useMemo } from "react";
import { CalendarToolbar } from "../CalendarToolbar";
import { DayEmployeeList } from "./DayEmployeeList";
import { SingleDayTimeAxis } from "./SingleDayTimeAxis";
import { DayGrid } from "./DayGrid";
import { DayCapacityBar } from "./DayCapacityBar";
import { useDayCalendarData } from "@/hooks/useDayCalendarData";
import { useDayCalendarActions } from "@/hooks/useDayCalendarActions";
import { format } from "date-fns";

interface Employee {
  id: string;
  nombre: string;
  apellidos: string;
  avatar_url?: string;
  email?: string;
}

interface DayCalendarViewProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  selectedOrgId: string;
  onOrgChange: (orgId: string) => void;
  employees: Employee[];
}

export function DayCalendarView({
  selectedDate,
  onDateChange,
  selectedOrgId,
  onOrgChange,
  employees
}: DayCalendarViewProps) {
  const [searchTerm, setSearchTerm] = useState("");

  // Load shifts for single day
  const { shifts, loading: shiftsLoading, refresh } = useDayCalendarData(selectedDate, selectedOrgId);
  
  // Actions for shifts
  const { updateShift, deleteShift, createShift } = useDayCalendarActions(refresh);
  
  const handleSave = () => {
    console.log("Guardando cambios...");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExport = () => {
    console.log("Exportando...");
  };

  const handleOpenSettings = () => {
    console.log("Abriendo configuración...");
  };

  const handleDelete = () => {
    if (confirm("¿Estás seguro de que deseas eliminar este calendario?")) {
      console.log("Eliminando calendario...");
    }
  };

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Calendar Toolbar */}
      <CalendarToolbar
        viewMode="day"
        selectedDate={selectedDate}
        onDateChange={onDateChange}
        hasUnsavedChanges={false}
        onSave={handleSave}
        onPrint={handlePrint}
        onExport={handleExport}
        onOpenSettings={handleOpenSettings}
        onDelete={handleDelete}
      />

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel: Employee List (fixed, no horizontal scroll) */}
        <div className="w-64 border-r bg-background overflow-y-auto">
          <DayEmployeeList 
            employees={employees}
            searchTerm={searchTerm}
          />
        </div>

        {/* Right Panel: Single Day Timeline with horizontal scroll */}
        <div className="flex-1 flex flex-col overflow-hidden bg-muted/20">
          {/* Single Day Time Axis (sticky) */}
          <SingleDayTimeAxis 
            selectedDate={selectedDate}
            shifts={shifts}
          />

          {/* Grid with shifts (scrollable) */}
          <div className="flex-1 overflow-x-auto overflow-y-auto">
            {shiftsLoading ? (
              <div className="flex h-full items-center justify-center">
                <p className="text-sm text-muted-foreground">Cargando turnos...</p>
              </div>
            ) : (
              <DayGrid
                employees={employees}
                selectedDate={selectedDate}
                shifts={shifts}
                onUpdate={updateShift}
                onDelete={deleteShift}
                onCreate={async (employeeId: string, date: Date, shiftData: any) => {
                  await createShift({
                    date: date.toISOString().split('T')[0],
                    employee_id: employeeId,
                    shift_name: shiftData.name || shiftData.shift_name || 'Turno',
                    start_time: shiftData.startTime || shiftData.start_time,
                    end_time: shiftData.endTime || shiftData.end_time,
                    org_id: selectedOrgId,
                    break_duration: shiftData.breakDuration || shiftData.break_duration,
                    notes: shiftData.notes,
                    color: shiftData.color || '#86efac'
                  });
                }}
                readOnly={false}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
