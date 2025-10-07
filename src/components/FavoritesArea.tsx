import React from 'react';
import { Card } from "@/components/ui/card";
import { ShiftCard } from "@/components/ShiftCard";
import { SavedShift } from "@/store/savedShiftsStore";
import { Coffee } from "lucide-react";

interface FavoritesAreaProps {
  isVisible: boolean;
  favoriteShifts: SavedShift[];
  onDragStart: (e: React.DragEvent, shift: SavedShift) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onRemoveFavorite: (shiftId: string) => void;
}

export const FavoritesArea: React.FC<FavoritesAreaProps> = ({
  isVisible,
  favoriteShifts,
  onDragStart,
  onDrop,
  onDragOver,
  onRemoveFavorite
}) => {
  if (!isVisible) return null;

  // Horario de descanso semanal por defecto (no eliminable)
  const defaultRestShift: SavedShift = {
    id: 'rest-default',
    name: 'Descanso Semanal',
    startTime: '',
    endTime: '',
    color: '#10b981', // Verde moderno y fresco
    accessType: 'absence',
    isSystemDefault: true,
    description: 'Día libre del colaborador',
    
    createdAt: new Date(),
    updatedAt: new Date()
  };

  // Función para ordenar turnos por horario
  const sortShiftsByTime = (shifts: SavedShift[]) => {
    return shifts.sort((a, b) => {
      // Los turnos de ausencia (sin horario) van al final
      if (a.accessType === 'absence' && b.accessType !== 'absence') return 1;
      if (b.accessType === 'absence' && a.accessType !== 'absence') return -1;
      if (a.accessType === 'absence' && b.accessType === 'absence') return 0;
      
      // Si ambos tienen horario, ordenar por startTime
      if (a.startTime && b.startTime) {
        return a.startTime.localeCompare(b.startTime);
      }
      
      // Los turnos sin horario van después de los que sí tienen
      if (a.startTime && !b.startTime) return -1;
      if (!a.startTime && b.startTime) return 1;
      
      return 0;
    });
  };

  const sortedFavoriteShifts = sortShiftsByTime([...favoriteShifts]);
  const allShifts = [defaultRestShift, ...sortedFavoriteShifts];

  return (
    <div className="w-full animate-fade-in">
      <Card 
        className="p-2 mb-3 bg-gradient-to-r from-background to-muted/30 border-dashed border border-muted-foreground/20 rounded-lg shadow-sm"
        onDrop={(e) => {
          onDrop(e);
        }}
        onDragOver={(e) => {
          onDragOver(e);
        }}
        onDragEnter={(e) => {
          e.preventDefault();
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></div>
          <h3 className="text-xs font-medium text-muted-foreground">
            Turnos Favoritos
          </h3>
          <div className="text-[10px] text-muted-foreground/70">
            (Se adaptan automáticamente al contrato del empleado)
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {allShifts.map((shift) => (
            <div
              key={shift.id}
              className="relative group"
              draggable
              onDragStart={(e) => {
                // Añadir identificador para que sea reconocido como favorito en el drop
                const dragData = {
                  type: 'favorite',
                  shift: shift,
                  isFavorite: true
                };
                e.dataTransfer.setData('application/json', JSON.stringify(dragData));
                onDragStart(e, shift);
              }}
            >
              <div className="transition-all duration-200 hover:scale-105 cursor-move">
                <Card className="px-2 py-1 text-[10px] font-medium rounded-md border border-border/50 bg-background/80 backdrop-blur-sm hover:bg-background shadow-sm min-w-fit relative">
                  <div className="flex items-center gap-1">
                    <div 
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0" 
                      style={{ backgroundColor: shift.color }}
                    ></div>
                    <span className="text-foreground/90 font-light whitespace-nowrap">
                      {shift.name === 'Descanso Semanal' ? 'Libre' : shift.name}
                    </span>
                    {shift.startTime && shift.endTime && shift.accessType !== 'absence' && (
                      <span className="text-muted-foreground/70 text-[9px] ml-0.5">
                        {shift.startTime}-{shift.endTime}
                      </span>
                    )}
                    {shift.startTime && shift.endTime && shift.accessType !== 'absence' && (
                      <span className="text-blue-500/60 text-[8px] ml-0.5" title="Se adapta al contrato del empleado">
                        📏
                      </span>
                    )}
                  </div>
                  {/* Icono de café para favoritos con descanso */}
                  {shift.hasBreak && (
                    <div className="absolute -top-1 -left-1 z-10 bg-white/90 rounded-full p-0.5">
                      <Coffee className="h-2 w-2 text-amber-700 drop-shadow-sm" />
                    </div>
                  )}
                </Card>
              </div>
              
              {/* Solo mostrar botón de eliminar si no es el turno por defecto */}
              {!shift.isSystemDefault && (
                <button
                  onClick={() => onRemoveFavorite(shift.id)}
                  className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-destructive/80 hover:bg-destructive text-destructive-foreground rounded-full text-[8px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  title="Eliminar de favoritos"
                >
                  ×
                </button>
              )}
            </div>
          ))}
          
          {favoriteShifts.length === 0 && (
            <div className="w-full py-3 text-center">
              <div className="text-muted-foreground/50 text-xs">
                <div className="text-lg mb-1">⭐</div>
                <div>Arrastra turnos aquí para agregarlos a favoritos</div>
                <div className="text-[9px] mt-0.5">
                  Se adaptarán automáticamente a las horas del contrato del empleado
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};