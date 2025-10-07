import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft, 
  ChevronRight, 
  Save, 
  Settings, 
  Trash2,
  ChevronsLeft,
  ChevronsRight
} from "lucide-react";
import { format, addDays, subDays, addWeeks, subWeeks, startOfWeek } from "date-fns";
import { es } from "date-fns/locale";
import { ViewModeSelector } from "./ViewModeSelector";
import { CalendarPublishButton } from "@/components/CalendarPublishButton";
import { OrganizationFilter } from "@/components/filters/OrganizationFilter";
import { Input } from "@/components/ui/input";
import { X, ArrowUpDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface CalendarToolbarProps {
  // Navigation
  viewMode: 'day' | 'week';
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  
  // Organization & Search (optional, for day view)
  selectedOrgId?: string | null;
  onOrgChange?: (orgId: string | null) => void;
  searchTerm?: string;
  onSearchChange?: (term: string) => void;
  
  // Actions
  hasUnsavedChanges?: boolean;
  onSave?: () => void;
  onPrint?: () => void;
  onExport?: () => void;
  
  // Publishing
  isPublished?: boolean;
  isDraft?: boolean;
  canPublish?: boolean;
  isPublishing?: boolean;
  publishedAt?: string;
  version?: number;
  onPublish?: () => Promise<boolean>;
  onUnpublish?: () => Promise<boolean>;
  
  // Settings
  onOpenSettings?: () => void;
  onDelete?: () => void;
  
  // Day-specific
  sortByTime?: boolean;
  onToggleSort?: () => void;
}

export function CalendarToolbar({
  viewMode,
  selectedDate,
  onDateChange,
  selectedOrgId,
  onOrgChange,
  searchTerm,
  onSearchChange,
  hasUnsavedChanges,
  onSave,
  onPrint,
  onExport,
  isPublished,
  isDraft,
  canPublish,
  isPublishing,
  publishedAt,
  version,
  onPublish,
  onUnpublish,
  onOpenSettings,
  onDelete,
  sortByTime,
  onToggleSort,
}: CalendarToolbarProps) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const handlePreviousWeek = () => {
    const prevWeek = subWeeks(selectedDate, 1);
    const monday = startOfWeek(prevWeek, { weekStartsOn: 1 });
    onDateChange(monday);
  };

  const handleNextWeek = () => {
    const nextWeek = addWeeks(selectedDate, 1);
    const monday = startOfWeek(nextWeek, { weekStartsOn: 1 });
    onDateChange(monday);
  };

  const handlePreviousDay = () => {
    onDateChange(subDays(selectedDate, 1));
  };

  const handleNextDay = () => {
    onDateChange(addDays(selectedDate, 1));
  };

  const getDateLabel = () => {
    if (viewMode === 'week') {
      const weekStart = startOfWeek(selectedDate, { weekStartsOn: 1 });
      const weekEnd = addDays(weekStart, 6);
      return `${format(weekStart, 'dd MMM', { locale: es })} - ${format(weekEnd, 'dd MMM yyyy', { locale: es })}`;
    }
    return format(selectedDate, 'dd MMM yyyy', { locale: es });
  };

  return (
    <div className="space-y-3">
      {/* Primera fila: Acciones principales */}
      <div className="flex items-center justify-between">
        {/* IZQUIERDA: Acciones de guardar/exportar */}
        <div className="flex items-center gap-2">
          {onSave && (
            <Button
              variant={hasUnsavedChanges ? "default" : "outline"}
              size="sm"
              onClick={onSave}
              className="gap-2"
            >
              <Save className="h-4 w-4" />
              Guardar
            </Button>
          )}
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Exportar
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={onPrint}>
                Imprimir
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onExport}>
                Exportar PDF
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onExport}>
                Exportar Excel
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onExport}>
                Exportar Imagen
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* CENTRO: Navegación + Selector de vista */}
        <div className="flex items-center gap-3">
          {/* Navegación de fecha */}
          <div className="flex items-center gap-1">
            {/* Vista DÍA: << semana anterior, < día anterior, > día siguiente, >> semana siguiente */}
            {viewMode === 'day' && (
              <>
                {/* Botón semana anterior */}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handlePreviousWeek}
                  className="h-8 w-8"
                >
                  <ChevronsLeft className="h-4 w-4" />
                </Button>

                {/* Botón día anterior */}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handlePreviousDay}
                  className="h-8 w-8"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                {/* Date Picker */}
                <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "justify-start text-left font-normal min-w-[200px]",
                        !selectedDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {getDateLabel()}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="center">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={(date) => {
                        if (date) {
                          onDateChange(date);
                          setIsCalendarOpen(false);
                        }
                      }}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>

                {/* Botón día siguiente */}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleNextDay}
                  className="h-8 w-8"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>

                {/* Botón semana siguiente (lunes) */}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleNextWeek}
                  className="h-8 w-8"
                >
                  <ChevronsRight className="h-4 w-4" />
                </Button>
              </>
            )}

            {/* Vista SEMANA: solo < y > para navegar semanas */}
            {viewMode === 'week' && (
              <>
                {/* Botón semana anterior */}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handlePreviousWeek}
                  className="h-8 w-8"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                {/* Date Picker */}
                <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "justify-start text-left font-normal min-w-[200px]",
                        !selectedDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {getDateLabel()}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="center">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={(date) => {
                        if (date) {
                          // Ajustar a lunes de la semana seleccionada
                          const monday = startOfWeek(date, { weekStartsOn: 1 });
                          onDateChange(monday);
                          setIsCalendarOpen(false);
                        }
                      }}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>

                {/* Botón semana siguiente */}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleNextWeek}
                  className="h-8 w-8"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>

          {/* Selector de vista */}
          <ViewModeSelector />
        </div>

        {/* DERECHA: Publicar + Papelera + Settings */}
        <div className="flex items-center gap-2">
          {onOpenSettings && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="h-8 w-8">
                  <Settings className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onOpenSettings}>
                  Configuración de Horarios
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Configuración de pausas
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Exportar el balance anual
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Insights de tiempo
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Configurar días de descanso
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Horarios rotativos
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Limpiar datos del calendario
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {onDelete && (
            <Button
              variant="outline"
              size="icon"
              onClick={onDelete}
              className="h-8 w-8"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}

          {onPublish && onUnpublish && (
            <CalendarPublishButton
              isPublished={isPublished}
              isDraft={isDraft}
              canPublish={canPublish}
              isPublishing={isPublishing}
              publishedAt={publishedAt}
              version={version}
              onPublish={onPublish}
              onUnpublish={onUnpublish}
            />
          )}
        </div>
      </div>

      {/* Segunda fila OPCIONAL (solo para vista día) */}
      {viewMode === 'day' && (onOrgChange || onSearchChange || onToggleSort) && (
        <div className="flex items-center gap-2">
          {onOrgChange && (
            <OrganizationFilter
              value={selectedOrgId || 'all'}
              onChange={onOrgChange}
            />
          )}
          
          {onSearchChange && (
            <div className="relative flex-1 max-w-md">
              <Input
                type="text"
                placeholder="Buscar empleado..."
                value={searchTerm || ''}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pr-8"
              />
              {searchTerm && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          )}

          {onToggleSort && (
            <Button
              variant={sortByTime ? "default" : "outline"}
              size="sm"
              onClick={onToggleSort}
              className="gap-2"
            >
              <ArrowUpDown className="h-4 w-4" />
              Ordenar por hora
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
