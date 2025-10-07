import { useState, useEffect } from 'react';
import { supabase } from "@/integrations/supabase/client";
import { useCurrentOrganization } from '@/hooks/useCurrentOrganization';
import { useUserRole } from '@/hooks/useUserRole';
import { useActivityLog } from '@/hooks/useActivityLog';
import { format, startOfWeek, addDays } from 'date-fns';
import { es } from 'date-fns/locale';

interface PublishState {
  id?: string;
  status: 'draft' | 'published';
  published_at?: string;
  version?: number;
  isPublishing?: boolean;
}

export const useCalendarPublishState = (currentWeek: Date) => {
  const [publishState, setPublishState] = useState<PublishState>({ 
    status: 'draft',
    isPublishing: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { currentOrg } = useCurrentOrganization();
  const { isAdmin } = useUserRole();
  const { logActivity } = useActivityLog();

  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 });
  const weekEnd = addDays(weekStart, 6);

  // Load current publish state for the week
  const loadPublishState = async () => {
    if (!currentOrg?.org_id) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('turnos_publicos')
        .select('*')
        .eq('org_id', currentOrg.org_id)
        .eq('date_range_start', format(weekStart, 'yyyy-MM-dd'))
        .eq('date_range_end', format(weekEnd, 'yyyy-MM-dd'))
        .order('version', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) {
        console.error('Error loading publish state:', error);
        setError(error.message);
        return;
      }

      if (data) {
        setPublishState({
          id: data.id,
          status: (data.status === 'published' || data.status === 'draft') ? data.status : 'draft',
          published_at: data.published_at,
          version: data.version,
          isPublishing: false
        });
      } else {
        setPublishState({ 
          status: 'draft',
          isPublishing: false
        });
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMessage);
      console.error('Error in loadPublishState:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Publish calendar
  const publishCalendar = async (shiftBlocks: any[], employees: any[]) => {
    if (!currentOrg?.org_id || !isAdmin) {
      setError('No tiene permisos para publicar calendarios');
      return false;
    }

    if (!shiftBlocks || shiftBlocks.length === 0) {
      setError('No hay turnos para publicar');
      return false;
    }

    setPublishState(prev => ({ ...prev, isPublishing: true }));
    setError(null);

    try {
      const weekName = `Semana ${format(weekStart, 'dd/MM/yyyy')} - ${format(weekEnd, 'dd/MM/yyyy')}`;
      const newVersion = (publishState.version || 0) + 1;

      const shiftData = {
        shifts: shiftBlocks.map(shift => ({
          employeeId: shift.employeeId,
          date: typeof shift.date === 'string' ? shift.date : shift.date.toISOString().split('T')[0],
          startTime: shift.startTime,
          endTime: shift.endTime,
          name: shift.name || 'Turno',
          color: shift.color,
          notes: shift.notes,
          breakDuration: shift.breakDuration
        })),
        employees: employees.map(emp => ({
          id: emp.id,
          name: emp.name,
          role: emp.role,
          department: emp.department
        })),
        metadata: {
          totalShifts: shiftBlocks.length,
          employeeCount: employees.length,
          weekStart: format(weekStart, 'yyyy-MM-dd'),
          weekEnd: format(weekEnd, 'yyyy-MM-dd')
        }
      };

      let result;
      if (publishState.id) {
        // Update existing record
        result = await supabase
          .from('turnos_publicos')
          .update({
            status: 'published',
            published_at: new Date().toISOString(),
            version: newVersion,
            shift_data: shiftData,
            employee_count: employees.length,
            updated_at: new Date().toISOString()
          })
          .eq('id', publishState.id)
          .select()
          .single();
      } else {
        // Create new record
        result = await supabase
          .from('turnos_publicos')
          .insert({
            name: weekName,
            date_range_start: format(weekStart, 'yyyy-MM-dd'),
            date_range_end: format(weekEnd, 'yyyy-MM-dd'),
            status: 'published',
            published_at: new Date().toISOString(),
            version: newVersion,
            shift_data: shiftData,
            employee_count: employees.length,
            org_id: currentOrg.org_id
          })
          .select()
          .single();
      }

      if (result.error) {
        throw result.error;
      }

      // Update local state
      setPublishState({
        id: result.data.id,
        status: 'published',
        published_at: result.data.published_at,
        version: newVersion,
        isPublishing: false
      });

      // Log activity
      await logActivity({
        action: 'publicar_calendario',
        entityType: 'calendario',
        entityName: weekName,
        details: {
          version: newVersion,
          totalTurnos: shiftBlocks.length,
          empleados: employees.length,
          fechaPublicacion: new Date().toISOString()
        }
      });

      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al publicar calendario';
      setError(errorMessage);
      console.error('Error publishing calendar:', err);
      return false;
    } finally {
      setPublishState(prev => ({ ...prev, isPublishing: false }));
    }
  };

  // Unpublish calendar (revert to draft)
  const unpublishCalendar = async () => {
    if (!currentOrg?.org_id || !isAdmin || !publishState.id) {
      setError('No tiene permisos para despublicar calendarios');
      return false;
    }

    setPublishState(prev => ({ ...prev, isPublishing: true }));
    setError(null);

    try {
      const { error } = await supabase
        .from('turnos_publicos')
        .update({
          status: 'draft',
          updated_at: new Date().toISOString()
        })
        .eq('id', publishState.id);

      if (error) {
        throw error;
      }

      // Update local state
      setPublishState(prev => ({
        ...prev,
        status: 'draft',
        isPublishing: false
      }));

      // Log activity
      await logActivity({
        action: 'despublicar_calendario',
        entityType: 'calendario',
        entityName: `Semana ${format(weekStart, 'dd/MM/yyyy')}`,
        details: {
          version: publishState.version,
          fechaDespublicacion: new Date().toISOString()
        }
      });

      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al despublicar calendario';
      setError(errorMessage);
      console.error('Error unpublishing calendar:', err);
      return false;
    } finally {
      setPublishState(prev => ({ ...prev, isPublishing: false }));
    }
  };

  // Load state when week changes
  useEffect(() => {
    loadPublishState();
  }, [currentWeek, currentOrg?.org_id]);

  return {
    publishState,
    isLoading,
    error,
    publishCalendar,
    unpublishCalendar,
    canPublish: isAdmin && !publishState.isPublishing,
    isPublished: publishState.status === 'published',
    isDraft: publishState.status === 'draft',
    clearError: () => setError(null)
  };
};