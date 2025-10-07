import React from 'react';
import { getSavedShiftsSync } from "@/store/savedShiftsStore";

interface TimeSlotRectanglesProps {
  onSlotClick: (shiftIndex: number, e: React.MouseEvent) => void;
}

export const TimeSlotRectangles: React.FC<TimeSlotRectanglesProps> = ({ onSlotClick }) => {
  const savedShifts = getSavedShiftsSync();
  const mainShifts = savedShifts.slice(0, 3); // Tomar solo los primeros 3 turnos

  return (
    <div className="absolute top-1 left-1 right-1 flex gap-0.5 z-10">
      {mainShifts.map((shift, index) => (
        <div
          key={index}
          className="flex-1 h-2 border cursor-pointer transition-all duration-150 rounded-sm hover:bg-gray-100/20"
          style={{ 
            borderColor: shift.color,
            borderWidth: '1px',
            backgroundColor: 'transparent'
          }}
          onClick={(e) => onSlotClick(index, e)}
          title={`${shift.name} (${shift.startTime} - ${shift.endTime})`}
        />
      ))}
    </div>
  );
};