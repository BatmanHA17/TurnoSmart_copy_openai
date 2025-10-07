import { useLocation, useNavigate } from "react-router-dom";
import { CalendarViewMode, CalendarView } from "@/types/calendarViews";
import { Calendar, Users, Tag, CalendarDays, UserCheck } from "lucide-react";

export const CALENDAR_VIEWS: CalendarView[] = [
  {
    id: "day",
    label: "Vista por día",
    icon: Calendar,
    available: true,
    route: "/turnosmart/day"
  },
  {
    id: "week",
    label: "Vista por empleado",
    icon: Users,
    available: true,
    route: "/turnosmart/week"
  },
  {
    id: "tags",
    label: "Vista por etiquetas",
    icon: Tag,
    available: false,
    route: "/turnosmart/tags"
  },
  {
    id: "month",
    label: "Vista por mes",
    icon: CalendarDays,
    available: false,
    route: "/turnosmart/month"
  },
  {
    id: "attendance",
    label: "Vista de asistencias y ausencias",
    icon: UserCheck,
    available: false,
    route: "/turnosmart/attendance"
  }
];

export function useCalendarViewMode() {
  const location = useLocation();
  const navigate = useNavigate();

  const getCurrentView = (): CalendarViewMode => {
    const path = location.pathname;
    
    if (path.includes("/turnosmart/day")) return "day";
    if (path.includes("/turnosmart/tags")) return "tags";
    if (path.includes("/turnosmart/month")) return "month";
    if (path.includes("/turnosmart/attendance")) return "attendance";
    if (path.includes("/turnosmart/week") || path === "/turnosmart") return "week";
    
    return "week"; // default
  };

  const currentView = getCurrentView();

  const changeView = (view: CalendarView) => {
    if (!view.available) return;
    
    const searchParams = new URLSearchParams(location.search);
    navigate(`${view.route}?${searchParams.toString()}`);
  };

  return {
    currentView,
    views: CALENDAR_VIEWS,
    changeView
  };
}
