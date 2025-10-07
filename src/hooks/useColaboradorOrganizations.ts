import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface ColaboradorOrgAccess {
  id: string;
  org_id: string;
  org_name: string;
  granted_at: string;
  is_active: boolean;
}

export const useColaboradorOrganizations = (colaboradorId: string | null) => {
  const [accesses, setAccesses] = useState<ColaboradorOrgAccess[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAccesses = async () => {
    if (!colaboradorId) {
      setAccesses([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const { data, error: fetchError } = await supabase
        .from('colaborador_organization_access')
        .select(`
          id,
          org_id,
          granted_at,
          is_active,
          organizations!inner(name)
        `)
        .eq('colaborador_id', colaboradorId)
        .eq('is_active', true);

      if (fetchError) throw fetchError;

      const formattedAccesses: ColaboradorOrgAccess[] = (data || []).map(access => ({
        id: access.id,
        org_id: access.org_id,
        org_name: (access.organizations as any)?.name || 'Sin nombre',
        granted_at: access.granted_at,
        is_active: access.is_active
      }));

      setAccesses(formattedAccesses);
    } catch (err) {
      console.error('Error fetching colaborador organizations:', err);
      setError(err instanceof Error ? err.message : 'Error desconocido');
      setAccesses([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccesses();
  }, [colaboradorId]);

  const grantAccess = async (orgId: string) => {
    if (!colaboradorId) return false;

    try {
      const { error } = await supabase
        .from('colaborador_organization_access')
        .upsert({
          colaborador_id: colaboradorId,
          org_id: orgId,
          granted_by: (await supabase.auth.getUser()).data.user?.id,
          is_active: true
        }, {
          onConflict: 'colaborador_id,org_id'
        });

      if (error) throw error;
      await fetchAccesses();
      return true;
    } catch (err) {
      console.error('Error granting access:', err);
      return false;
    }
  };

  const revokeAccess = async (orgId: string) => {
    if (!colaboradorId) return false;

    try {
      const { error } = await supabase
        .from('colaborador_organization_access')
        .update({ is_active: false })
        .eq('colaborador_id', colaboradorId)
        .eq('org_id', orgId);

      if (error) throw error;
      await fetchAccesses();
      return true;
    } catch (err) {
      console.error('Error revoking access:', err);
      return false;
    }
  };

  const updateAccesses = async (orgIds: string[]) => {
    if (!colaboradorId) return false;

    try {
      const user = await supabase.auth.getUser();
      
      // Desactivar todos los accesos actuales
      await supabase
        .from('colaborador_organization_access')
        .update({ is_active: false })
        .eq('colaborador_id', colaboradorId);

      // Crear o reactivar accesos para las organizaciones seleccionadas
      if (orgIds.length > 0) {
        const upsertData = orgIds.map(orgId => ({
          colaborador_id: colaboradorId,
          org_id: orgId,
          granted_by: user.data.user?.id,
          is_active: true
        }));

        const { error } = await supabase
          .from('colaborador_organization_access')
          .upsert(upsertData, {
            onConflict: 'colaborador_id,org_id'
          });

        if (error) throw error;
      }

      await fetchAccesses();
      return true;
    } catch (err) {
      console.error('Error updating accesses:', err);
      return false;
    }
  };

  return {
    accesses,
    loading,
    error,
    refetch: fetchAccesses,
    grantAccess,
    revokeAccess,
    updateAccesses
  };
};
