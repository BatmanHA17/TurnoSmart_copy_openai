import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { getSavedShifts, getSavedShiftsSync } from "@/store/savedShiftsStore";
import { CalendarX, Clock } from "lucide-react";

interface ShiftSelectorPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onShiftSelected: (shift: any) => void;
  onAdvancedOptions: () => void;
  position: { x: number; y: number };
}

export function ShiftSelectorPopup({
  isOpen,
  onClose,
  onShiftSelected,
  onAdvancedOptions,
  position
}: ShiftSelectorPopupProps) {
  const [showAbsences, setShowAbsences] = useState(false);
  const [allShifts, setAllShifts] = useState<any[]>([]);

  // Combinar horarios guardados en store y favoritos de localStorage
  useEffect(() => {
    const loadShifts = async () => {
      // Cargar desde la base de datos primero
      const savedShifts = await getSavedShifts();
      console.log('✅ Saved shifts from database:', savedShifts);
      
      // Cargar favoritos desde localStorage
      try {
        const stored = localStorage.getItem('turnosmart-favorite-shifts');
        const favoriteShifts = stored ? JSON.parse(stored) : [];
        console.log('✅ Favorite shifts from localStorage:', favoriteShifts);
        
        // Filtrar duplicados basándose en el nombre
        const combined = [...savedShifts];
        favoriteShifts.forEach((fav: any) => {
          const exists = combined.some(shift => shift.name === fav.name);
          if (!exists) {
            combined.push(fav);
          }
        });
        
        console.log('✅ Shifts combinados (store + favoritos):', combined);
        setAllShifts(combined);
      } catch (error) {
        console.error('Error cargando favoritos:', error);
        setAllShifts(savedShifts);
      }
    };

    if (isOpen) {
      loadShifts();
    }
  }, [isOpen]); // Recargar cuando se abra el modal
  
  // Separar turnos normales de ausencias
  const regularShifts = allShifts.filter(shift => shift.accessType !== 'absence');
  const absenceShifts = allShifts.filter(shift => shift.accessType === 'absence');

  if (!isOpen) return null;

  // Calculate responsive position to avoid overflow
  const calculatePosition = () => {
    const popup = { width: 288, height: 384 }; // w-72 = 288px, max-h-96 = 384px
    const viewport = { width: window.innerWidth, height: window.innerHeight };
    
    let left = position.x;
    let top = position.y;
    
    // Adjust horizontal position if popup overflows right
    if (left + popup.width > viewport.width - 20) {
      left = viewport.width - popup.width - 20;
    }
    
    // Adjust horizontal position if popup overflows left
    if (left < 20) {
      left = 20;
    }
    
    // Adjust vertical position if popup overflows bottom
    if (top + popup.height > viewport.height - 20) {
      top = viewport.height - popup.height - 20;
    }
    
    // Adjust vertical position if popup overflows top
    if (top < 20) {
      top = 20;
    }
    
    return { left, top };
  };

  const finalPosition = calculatePosition();

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 z-40"
        onClick={onClose}
      />
      
      {/* Popup Card - Estilo TurnoSmart con posicionamiento responsive */}
      <Card 
        className="fixed z-50 w-72 bg-white shadow-xl border border-gray-200 max-h-96 overflow-hidden"
        style={{
          left: `${finalPosition.left}px`,
          top: `${finalPosition.top}px`,
        }}
      >
        <div className="p-3 space-y-2">
          <div className="text-xs font-medium text-gray-600 mb-3">
            Seleccionar horario o ausencia
          </div>

          {/* Toggle para mostrar ausencias */}
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <CalendarX className="h-4 w-4 text-gray-500" />
              <span className="text-xs font-medium text-gray-700">Mostrar ausencias</span>
              <span className="text-xs text-gray-500">({absenceShifts.length})</span>
            </div>
            <Switch
              checked={showAbsences}
              onCheckedChange={setShowAbsences}
            />
          </div>
          
          <div className="overflow-y-auto max-h-60 space-y-3">
            {/* Turnos Regulares */}
            {regularShifts.length > 0 && (
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                  <Clock className="h-3 w-3" />
                  Horarios de Trabajo ({regularShifts.length})
                </div>
                <div className="space-y-1">
                  {regularShifts.map((shift) => (
                    <Button
                      key={shift.id}
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start h-auto p-2 border hover:bg-gray-50"
                      onClick={() => {
                        onShiftSelected(shift);
                        onClose();
                      }}
                      style={{ borderLeftColor: shift.color, borderLeftWidth: '3px' }}
                    >
                      <div className="text-left">
                        <div className="text-xs font-medium text-gray-900">
                          {shift.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {shift.startTime} - {shift.endTime}
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Ausencias - Solo mostrar si el toggle está activado */}
            {showAbsences && absenceShifts.length > 0 && (
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                  <CalendarX className="h-3 w-3" />
                  Tipos de Ausencia ({absenceShifts.length})
                </div>
                <div className="space-y-1">
                  {absenceShifts.map((shift) => (
                    <Button
                      key={shift.id}
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start h-auto p-2 border hover:bg-gray-50"
                      onClick={() => {
                        onShiftSelected(shift);
                        onClose();
                      }}
                      style={{ borderLeftColor: shift.color, borderLeftWidth: '3px' }}
                    >
                      <div className="text-left">
                        <div className="text-xs font-medium text-gray-900">
                          {shift.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {shift.startTime && shift.endTime ? `${shift.startTime} - ${shift.endTime}` : 'Día completo'}
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Mensaje cuando no hay turnos */}
            {regularShifts.length === 0 && (!showAbsences || absenceShifts.length === 0) && (
              <div className="text-center py-4 text-xs text-gray-500">
                {!showAbsences && absenceShifts.length > 0 
                  ? "No hay horarios guardados. Activa 'Mostrar ausencias' para ver tipos de ausencia."
                  : "No hay horarios guardados"
                }
              </div>
            )}
          </div>
          
          <div className="pt-2 border-t border-gray-100">
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-xs justify-start h-auto p-2 hover:bg-gray-50"
              onClick={() => {
                console.log('Botón Opciones avanzadas clickeado en ShiftSelectorPopup');
                onAdvancedOptions();
                onClose();
              }}
            >
              <span className="text-blue-600 mr-1">+</span>
              Opciones avanzadas
            </Button>
          </div>
        </div>
      </Card>
    </>
  );
}