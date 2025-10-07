import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.55.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface SigninRequest {
  email: string;
  redirectOrigin?: string;
}

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { email, redirectOrigin = Deno.env.get('APP_URL') || 'http://localhost:5173' }: SigninRequest = await req.json();

    console.log(`Processing signin request for email: ${email}`);

    if (!email) {
      return new Response(
        JSON.stringify({ error: 'Email is required' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Check if user exists in colaboradores table and is active
    const { data: colaboradores, error: colaboradorError } = await supabase
      .from('colaboradores')
      .select('*')
      .eq('email', email)
      .eq('status', 'activo');
    
    const colaborador = colaboradores?.[0]; // Take the first one if multiple exist

    if (colaboradorError) {
      console.error('Error checking colaboradores:', colaboradorError);
      return new Response(
        JSON.stringify({ error: 'Database error' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    if (!colaborador) {
      return new Response(
        JSON.stringify({ error: 'User not found or inactive' }),
        { 
          status: 404, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    console.log(`Found colaborador: ${colaborador.nombre} ${colaborador.apellidos}`);

    // Check if user exists in auth.users
    const { data: { users }, error: listError } = await supabase.auth.admin.listUsers();
    if (listError) {
      console.error('Error listing users:', listError);
      return new Response(
        JSON.stringify({ error: 'Error checking user existence' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    let authUser = users.find(user => user.email === email);
    
    if (!authUser) {
      // Create user if doesn't exist
      const tempPassword = 'temp-password-123';
      const { data: newUser, error: createError } = await supabase.auth.admin.createUser({
        email: email,
        password: tempPassword,
        email_confirm: true,
        user_metadata: {
          display_name: `${colaborador.nombre} ${colaborador.apellidos}`,
          first_name: colaborador.nombre,
          last_name: colaborador.apellidos
        }
      });

      if (createError) {
        console.error('Error creating user:', createError);
        return new Response(
          JSON.stringify({ error: 'Error creating user account' }),
          { 
            status: 500, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
          }
        );
      }

      authUser = newUser.user;
      console.log(`Created new auth user for ${email}`);
    } else {
      // Update existing user password
      const tempPassword = 'temp-password-123';
      const { error: updateError } = await supabase.auth.admin.updateUserById(authUser.id, {
        password: tempPassword,
        user_metadata: {
          display_name: `${colaborador.nombre} ${colaborador.apellidos}`,
          first_name: colaborador.nombre,
          last_name: colaborador.apellidos
        }
      });

      if (updateError) {
        console.error('Error updating user:', updateError);
        return new Response(
          JSON.stringify({ error: 'Error updating user account' }),
          { 
            status: 500, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
          }
        );
      }
      console.log(`Updated password for existing user ${email}`);
    }

    // Ensure profile exists
    const { error: profileError } = await supabase
      .from('profiles')
      .upsert({
        id: authUser.id,
        email: email,
        display_name: `${colaborador.nombre} ${colaborador.apellidos}`,
        first_name: colaborador.nombre,
        last_name: colaborador.apellidos
      }, {
        onConflict: 'id'
      });

    if (profileError) {
      console.error('Error upserting profile:', profileError);
    }

    // Check user roles from colaborador_roles and assign appropriate role
    const { data: roles, error: rolesError } = await supabase
      .from('colaborador_roles')
      .select('role')
      .eq('colaborador_id', colaborador.id)
      .eq('activo', true);

    if (rolesError) {
      console.error('Error fetching roles:', rolesError);
    }

    // Determine the highest role
    let userRole = 'user';
    let canonicalRole = 'EMPLOYEE';
    
    if (roles && roles.length > 0) {
      const roleHierarchy = ['propietario', 'administrador', 'director', 'manager', 'jefe_departamento', 'empleado'];
      const userRoles = roles.map(r => r.role);
      
      for (const role of roleHierarchy) {
        if (userRoles.includes(role)) {
          switch (role) {
            case 'propietario':
              userRole = 'super_admin';
              canonicalRole = 'OWNER';
              break;
            case 'administrador':
              userRole = 'admin';
              canonicalRole = 'ADMIN';
              break;
            case 'director':
              userRole = 'admin';
              canonicalRole = 'DIRECTOR';
              break;
            case 'manager':
              userRole = 'admin';
              canonicalRole = 'MANAGER';
              break;
            default:
              userRole = 'user';
              canonicalRole = 'EMPLOYEE';
          }
          break;
        }
      }
    }

    // Ensure user role exists
    const { error: roleError } = await supabase
      .from('user_roles')
      .upsert({
        user_id: authUser.id,
        role: userRole,
        role_canonical: canonicalRole
      }, {
        onConflict: 'user_id,role'
      });

    if (roleError) {
      console.error('Error upserting role:', roleError);
    }

    console.log(`User account setup completed successfully for ${email}`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'User account setup completed successfully',
        password: 'temp-password-123'
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Unexpected error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});