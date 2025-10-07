import { Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useCalendarViewMode } from "@/hooks/useCalendarViewMode";

export function ViewModeSelector() {
  const { currentView, views, changeView } = useCalendarViewMode();

  const currentViewData = views.find(v => v.id === currentView);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          {currentViewData && <currentViewData.icon className="h-4 w-4" />}
          {currentViewData?.label || "Vista"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="view-mode-dropdown">
        {views.map((view) => {
          const Icon = view.icon;
          const isActive = view.id === currentView;
          
          return (
            <DropdownMenuItem
              key={view.id}
              onClick={() => changeView(view)}
              disabled={!view.available}
              className="view-mode-dropdown-item gap-2"
            >
              <Icon className="h-4 w-4" />
              <span className="flex-1">{view.label}</span>
              {isActive && <Check className="h-4 w-4" />}
              {!view.available && (
                <span className="text-xs text-muted-foreground">(Próximamente)</span>
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
