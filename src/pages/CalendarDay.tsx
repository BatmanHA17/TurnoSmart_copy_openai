import { useEffect, useState } from "react";
import { DayCalendarView } from "@/components/calendar/day/DayCalendarView";
import { useCurrentOrganization } from "@/hooks/useCurrentOrganization";
import { supabase } from "@/integrations/supabase/client";

export default function CalendarDay() {
  const { currentOrg } = useCurrentOrganization();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);
  const [employees, setEmployees] = useState<any[]>([]);

  useEffect(() => {
    document.title = "Calendario Día – TurnoSmart";
  }, []);

  useEffect(() => {
    if (currentOrg) {
      setSelectedOrgId(currentOrg.org_id);
    }
  }, [currentOrg]);

  useEffect(() => {
    if (selectedOrgId) {
      fetchEmployees();
    }
  }, [selectedOrgId]);

  const fetchEmployees = async () => {
    if (!selectedOrgId) return;

    const { data, error } = await supabase
      .from('colaboradores')
      .select('id, nombre, apellidos, avatar_url, email')
      .eq('org_id', selectedOrgId)
      .eq('status', 'activo')
      .order('nombre', { ascending: true });
    
    if (error) {
      console.error('Error fetching employees:', error);
      return;
    }
    
    setEmployees(data || []);
  };

  if (!selectedOrgId) {
    return <div>Cargando...</div>;
  }

  return (
    <DayCalendarView
      selectedDate={selectedDate}
      onDateChange={setSelectedDate}
      selectedOrgId={selectedOrgId}
      onOrgChange={setSelectedOrgId}
      employees={employees}
    />
  );
}
