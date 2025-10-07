import { useMemo, useState } from "react";
import { format } from "date-fns";
import { ShiftBlockDay } from "@/hooks/useDayCalendarData";
import { ShiftCard } from "@/components/ShiftCard";
import { ShiftSelectorPopup } from "@/components/ShiftSelectorPopup";
import { ShiftDetailsPanel } from "@/components/ShiftDetailsPanel";
import { AdvancedShiftDialog } from "@/components/AdvancedShiftDialog";
import { DeleteShiftConfirmation } from "@/components/DeleteShiftConfirmation";
import { DeleteZone } from "@/components/DragDropZones";
import { TOTAL_SLOTS_PER_DAY } from "@/constants/dayCalendar";
import { toast } from "@/hooks/use-toast";

interface Employee {
  id: string;
  nombre: string;
  apellidos: string;
}

interface AdvancedEmployee {
  id: string;
  name: string;
  role: string;
  department: string;
  workingHours: string;
}

interface DayGridProps {
  employees: Employee[];
  selectedDate: Date;
  shifts: ShiftBlockDay[];
  onUpdate: (shiftId: string, updates: Partial<ShiftBlockDay>) => Promise<void>;
  onDelete: (shiftId: string) => Promise<void>;
  onCreate?: (employeeId: string, date: Date, shiftData: any) => Promise<void>;
  readOnly?: boolean;
}

export function DayGrid({ employees, selectedDate, shifts, onUpdate, onDelete, onCreate, readOnly = false }: DayGridProps) {
  const [showShiftSelector, setShowShiftSelector] = useState<{position: {x: number, y: number}, employeeId: string, date: Date} | null>(null);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState<{employeeId: string, date: Date} | null>(null);
  const [showShiftDetails, setShowShiftDetails] = useState<{shift: any, employee: any} | null>(null);
  const [editingShift, setEditingShift] = useState<any | null>(null);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState<any>(null);
  
  // Drag & Drop states - Simplificado
  const [isDragging, setIsDragging] = useState(false);
  const [showDeleteZone, setShowDeleteZone] = useState(false);
  const [isDeleteZoneHovered, setIsDeleteZoneHovered] = useState(false);

  // Calculate current time position (only if selected date is today)
  const nowPosition = useMemo(() => {
    const now = new Date();
    const isToday = format(now, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");
    
    if (!isToday) return null;
    
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const totalMinutes = hours * 60 + minutes;
    const percentage = (totalMinutes / (24 * 60)) * 100;
    
    return percentage;
  }, [selectedDate]);

  // Convert Employee to AdvancedEmployee format
  const mapToAdvancedEmployee = (emp: Employee): AdvancedEmployee => ({
    id: emp.id,
    name: `${emp.nombre} ${emp.apellidos}`,
    role: 'Empleado',
    department: 'General',
    workingHours: '0h/40h'
  });

  // Convert ShiftBlockDay to ShiftCard format
  const mapShiftToCardFormat = (shift: ShiftBlockDay) => ({
    id: shift.id,
    date: shift.date,
    name: shift.shift_name,
    startTime: shift.start_time,
    endTime: shift.end_time,
    color: shift.color,
    hasBreak: !!shift.break_duration,
    breaks: shift.break_duration ? [{
      id: '1',
      type: 'Pausa',
      duration: shift.break_duration,
      isPaid: false
    }] : [],
    notes: shift.notes,
    employee_id: shift.employee_id,
    shift_name: shift.shift_name,
    start_time: shift.start_time,
    end_time: shift.end_time,
    break_duration: shift.break_duration,
    slotStart: shift.slotStart,
    slotEnd: shift.slotEnd,
    isOvernight: shift.isOvernight
  });

  const handleCellClick = (e: React.MouseEvent, employeeId: string, date: Date) => {
    if (readOnly) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    setShowShiftSelector({
      position: { x: e.clientX, y: e.clientY },
      employeeId,
      date
    });
  };

  const handleShiftSelected = async (shiftData: any) => {
    if (!showShiftSelector || !onCreate) return;
    
    const { employeeId, date } = showShiftSelector;
    
    await onCreate(employeeId, date, shiftData);
    setShowShiftSelector(null);
  };

  const handleAdvancedOptions = () => {
    if (!showShiftSelector) return;
    
    setShowAdvancedOptions({
      employeeId: showShiftSelector.employeeId,
      date: showShiftSelector.date
    });
    setShowShiftSelector(null);
  };

  const handleShowDetails = (shift: any, employee: Employee) => {
    setShowShiftDetails({ shift, employee });
  };

  const handleEditShift = (shift: any) => {
    setEditingShift(shift);
  };

  const handleDeleteShift = (shift: any) => {
    setShowDeleteConfirmation(shift);
  };

  const confirmDelete = async () => {
    if (showDeleteConfirmation) {
      await onDelete(showDeleteConfirmation.id);
      setShowDeleteConfirmation(null);
    }
  };

  // Drag & Drop Handlers - Simplificado para solo cambio de horario horizontal
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e: React.DragEvent, targetEmployeeId: string, targetDate: Date) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsDragging(false);
    setShowDeleteZone(false);

    if (readOnly) {
      toast({
        title: "Calendario bloqueado",
        description: "No se pueden realizar cambios en un calendario publicado",
        variant: "destructive"
      });
      return;
    }

    try {
      const data = e.dataTransfer.getData('application/json');
      if (!data) return;

      const dragData = JSON.parse(data);
      
      // Solo permitir drag horizontal para cambio de horario
      if (dragData.type === 'time-drag' && dragData.shift) {
        // Calcular nueva hora basada en la posición del drop
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const totalWidth = rect.width;
        
        // Calcular el slot (30 min cada uno) basado en la posición
        const percentage = clickX / totalWidth;
        const totalMinutes = percentage * 24 * 60;
        const newStartSlot = Math.round(totalMinutes / 30);
        
        // Calcular duración del turno en slots
        const duration = dragData.shift.slotEnd - dragData.shift.slotStart;
        const newEndSlot = newStartSlot + duration;
        
        // Validar que no se salga del día
        if (newStartSlot >= 0 && newEndSlot <= 48) {
          // Convertir slots a tiempo HH:MM
          const startHour = Math.floor(newStartSlot / 2);
          const startMinute = (newStartSlot % 2) * 30;
          const endHour = Math.floor(newEndSlot / 2);
          const endMinute = (newEndSlot % 2) * 30;
          
          const newStartTime = `${startHour.toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}:00`;
          const newEndTime = `${endHour.toString().padStart(2, '0')}:${endMinute.toString().padStart(2, '0')}:00`;
          
          await onUpdate(dragData.shift.id, {
            start_time: newStartTime,
            end_time: newEndTime
          });

          toast({
            title: "Horario actualizado",
            description: `Nuevo horario: ${newStartTime.slice(0, 5)} - ${newEndTime.slice(0, 5)}`
          });
        }
      }
    } catch (error) {
      console.error('Error en drop:', error);
      toast({
        title: "Error",
        description: "No se pudo actualizar el horario",
        variant: "destructive"
      });
    }
  };

  const handleDeleteZoneDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setShowDeleteZone(false);
    setIsDragging(false);
    setIsDeleteZoneHovered(false);

    try {
      const data = e.dataTransfer.getData('application/json');
      if (!data) return;

      const dragData = JSON.parse(data);
      
      if (dragData.shift && dragData.shift.id) {
        await onDelete(dragData.shift.id);
        
        toast({
          title: "Turno eliminado",
          description: "El turno se eliminó correctamente"
        });
      }
    } catch (error) {
      console.error('Error eliminando turno:', error);
      toast({
        title: "Error",
        description: "No se pudo eliminar el turno",
        variant: "destructive"
      });
    }
  };

  return (
    <>
      <div className="relative min-w-max">
        {/* Current time red line - across all employees */}
        {nowPosition !== null && (
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-[100] pointer-events-none shadow-lg"
            style={{ left: `${nowPosition}%` }}
          >
            <div className="absolute top-0 -left-1.5 w-3 h-3 rounded-full bg-red-500 shadow-md" />
          </div>
        )}

        {/* Employee rows */}
        <div className="divide-y divide-border">
          {employees.map((employee) => {
            const dayShifts = shifts.filter(
              s => s.employee_id === employee.id
            );
            
            return (
              <div
                key={employee.id}
                className="relative h-10 hover:bg-accent/20 transition-colors flex"
              >
                {/* Single day column */}
                <div 
                  className="flex-1 relative cursor-pointer" 
                  style={{ minWidth: '100%', width: '100%' }}
                  onClick={(e) => {
                    // Solo abrir selector si no se clickeó en un shift
                    if (!(e.target as HTMLElement).closest('[data-shift-card]')) {
                      handleCellClick(e, employee.id, selectedDate);
                    }
                  }}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, employee.id, selectedDate)}
                >
                  {/* Grid background (24 hours) */}
                  <div className="absolute inset-0 flex">
                    {Array.from({ length: 24 }).map((_, hour) => (
                      <div
                        key={hour}
                        className="flex-1 border-r border-border/20 relative"
                      >
                        {/* 30-minute subdivision */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border/10" />
                      </div>
                    ))}
                  </div>

                  {/* Shift blocks for this day */}
                  <div className="absolute inset-0">
                    {dayShifts.map((shift) => {
                      // Calcular posición basada en slots
                      const startMinutes = shift.slotStart * 30;
                      const endMinutes = shift.slotEnd * 30;
                      const leftPercentage = (startMinutes / 1440) * 100;
                      const widthPercentage = ((endMinutes - startMinutes) / 1440) * 100;
                      
                      return (
                        <div
                          key={shift.id}
                          className="absolute top-0 bottom-0"
                          style={{
                            left: `${leftPercentage}%`,
                            width: `${widthPercentage}%`
                          }}
                        >
                          <ShiftCard
                            shift={mapShiftToCardFormat(shift)}
                            employee={employee}
                            onShowDetails={(s) => handleShowDetails(s, employee)}
                            onEdit={handleEditShift}
                            onDelete={handleDeleteShift}
                            onSelect={handleEditShift} // Al hacer clic en el bloque, abrir opciones avanzadas
                            onAddShift={(emp, date, e) => {
                              if (e) {
                                handleCellClick(e as React.MouseEvent, emp.id, selectedDate);
                              }
                            }}
                            onDragStart={() => {
                              setIsDragging(true);
                              setShowDeleteZone(true);
                            }}
                            onDragEnd={() => {
                              setIsDragging(false);
                              setShowDeleteZone(false);
                            }}
                            readOnly={readOnly}
                            shiftsCount={dayShifts.length}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Shift Selector Popup */}
      {showShiftSelector && (
        <ShiftSelectorPopup
          isOpen={true}
          onClose={() => setShowShiftSelector(null)}
          onShiftSelected={handleShiftSelected}
          onAdvancedOptions={handleAdvancedOptions}
          position={showShiftSelector.position}
        />
      )}

      {/* Advanced Shift Dialog */}
      {showAdvancedOptions && onCreate && (() => {
        const emp = employees.find(e => e.id === showAdvancedOptions.employeeId);
        return emp ? (
          <AdvancedShiftDialog
            isOpen={true}
            onClose={() => setShowAdvancedOptions(null)}
            employee={mapToAdvancedEmployee(emp)}
            date={showAdvancedOptions.date}
            onShiftAssigned={async (shiftData) => {
              await onCreate(showAdvancedOptions.employeeId, showAdvancedOptions.date, shiftData);
              setShowAdvancedOptions(null);
            }}
          />
        ) : null;
      })()}

      {/* Shift Details Panel */}
      {showShiftDetails && (
        <ShiftDetailsPanel
          isOpen={true}
          onClose={() => setShowShiftDetails(null)}
          shift={showShiftDetails.shift}
          employee={showShiftDetails.employee}
          onEdit={(shift) => {
            setEditingShift(shift);
            setShowShiftDetails(null);
          }}
          onDelete={(shift) => {
            setShowDeleteConfirmation(shift);
            setShowShiftDetails(null);
          }}
          onDuplicate={(shift) => {
            // Handle duplicate functionality
            console.log("Duplicate shift", shift);
          }}
        />
      )}

      {/* Edit Shift Dialog */}
      {editingShift && (() => {
        const emp = employees.find(e => e.id === editingShift.employee_id);
        return emp ? (
          <AdvancedShiftDialog
            isOpen={true}
            onClose={() => setEditingShift(null)}
            employee={mapToAdvancedEmployee(emp)}
            date={new Date(editingShift.date)}
            editingShift={editingShift}
            onShiftAssigned={async (shiftData) => {
              await onUpdate(editingShift.id, shiftData);
              setEditingShift(null);
            }}
          />
        ) : null;
      })()}

      {/* Delete Confirmation */}
      {showDeleteConfirmation && (
        <DeleteShiftConfirmation
          isOpen={true}
          onClose={() => setShowDeleteConfirmation(null)}
          onConfirm={confirmDelete}
          shiftName={showDeleteConfirmation.shift_name}
        />
      )}

      {/* Delete Zone - Global */}
      <DeleteZone
        isVisible={showDeleteZone && isDragging}
        isDragOver={isDeleteZoneHovered}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDeleteZoneHovered(true);
        }}
        onDragLeave={() => setIsDeleteZoneHovered(false)}
        onDrop={handleDeleteZoneDrop}
      />
    </>
  );
}

