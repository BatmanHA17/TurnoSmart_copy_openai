import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useCurrentOrganization } from './useCurrentOrganization';

export interface TeamAssignment {
  id: string;
  department_id: string;
  department_name: string;
  has_job: boolean;
  job_title?: string;
}

const useTeamAssignments = (colaboradorId: string) => {
  const { currentOrg } = useCurrentOrganization();
  const [assignments, setAssignments] = useState<TeamAssignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAssignments = async () => {
    if (!colaboradorId) {
      setAssignments([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      // Primero obtener el org_id del colaborador
      const { data: colaboradorData, error: colaboradorError } = await supabase
        .from('colaboradores')
        .select('org_id')
        .eq('id', colaboradorId)
        .single();

      if (colaboradorError) throw colaboradorError;
      
      if (!colaboradorData?.org_id) {
        console.warn('⚠️ Colaborador sin org_id asignado');
        setAssignments([]);
        setLoading(false);
        return;
      }

      console.log('🔍 Buscando equipos para colaborador en org:', colaboradorData.org_id);
      
      // Obtener asignaciones usando el org_id del colaborador
      const { data: departmentAssignments, error: deptError } = await supabase
        .from('colaborador_departments')
        .select(`
          id,
          department_id,
          is_active,
          job_departments:department_id (
            id,
            value
          )
        `)
        .eq('colaborador_id', colaboradorId)
        .eq('org_id', colaboradorData.org_id)
        .eq('is_active', true);

      if (deptError) {
        throw deptError;
      }

      // Para cada departamento asignado, verificar si tiene jobs asociados
      const enrichedAssignments: TeamAssignment[] = [];
      
      if (departmentAssignments && departmentAssignments.length > 0) {
        for (const assignment of departmentAssignments) {
          // Buscar jobs en este departamento usando el org_id del colaborador
          const { data: jobs, error: jobsError } = await supabase
            .from('jobs')
            .select('id, title')
            .eq('department_id', assignment.department_id)
            .eq('org_id', colaboradorData.org_id)
            .limit(1);

          const hasJob = !jobsError && jobs && jobs.length > 0;
          
          enrichedAssignments.push({
            id: assignment.id,
            department_id: assignment.department_id,
            department_name: (assignment.job_departments as any)?.value || 'Departamento sin nombre',
            has_job: hasJob,
            job_title: hasJob ? jobs[0].title : undefined
          });
        }
      }

      setAssignments(enrichedAssignments);
    } catch (err) {
      console.error('Error fetching team assignments:', err);
      setError(err instanceof Error ? err.message : 'Error desconocido');
      setAssignments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, [colaboradorId]);

  const refetch = () => {
    fetchAssignments();
  };

  // Función helper para obtener el estado de los puestos de trabajo
  const getJobStatus = () => {
    const teamsWithoutJobs = assignments.filter(team => !team.has_job);
    
    if (assignments.length === 0) {
      return { type: 'none', message: 'Sin equipos asignados' };
    }
    
    if (teamsWithoutJobs.length === 0) {
      return { type: 'complete', message: 'Todos los equipos tienen puestos asignados' };
    }
    
    if (teamsWithoutJobs.length === assignments.length) {
      return { type: 'incomplete', message: 'Ningún equipo tiene puesto de trabajo asignado' };
    }
    
    return { 
      type: 'partial', 
      message: 'No hay puesto de trabajo en uno o varios de los equipos seleccionados' 
    };
  };

  return {
    assignments,
    loading,
    error,
    refetch,
    getJobStatus
  };
};

export { useTeamAssignments };