# Documentación de Verificación RLS - Fase 3

## Queries de Verificación Manual

### 1. Verificar acceso a perfil propio
```sql
-- Como usuario autenticado, debería poder ver solo mi perfil
SELECT * FROM profiles WHERE id = auth.uid();
-- Resultado esperado: 1 fila con mi información
```

### 2. Verificar organizaciones del usuario
```sql
-- Debería ver solo las organizaciones donde soy miembro
SELECT * FROM get_user_organizations();
-- Resultado esperado: Lista de mis organizaciones con roles
```

### 3. Verificar membresías
```sql
-- Solo debería ver membresías de mis organizaciones
SELECT m.* FROM memberships m 
JOIN organizations o ON o.id = m.org_id
WHERE EXISTS (
  SELECT 1 FROM memberships my_m 
  WHERE my_m.org_id = o.id AND my_m.user_id = auth.uid()
);
```

### 4. Verificar logs de actividad
```sql
-- Solo debería ver mis logs o logs de mis organizaciones (si soy admin)
SELECT * FROM activity_log 
WHERE user_id = auth.uid() 
   OR EXISTS (
     SELECT 1 FROM memberships m 
     WHERE m.user_id = auth.uid() 
       AND m.role IN ('OWNER', 'ADMIN')
   );
```

## Tests Automáticos con Función RLS

### Ejecutar verificación automática
```sql
SELECT * FROM test_rls_access();
```

**Resultados esperados:**
- `profile_access`: PASS - Usuario puede ver su propio perfil
- `org_membership`: PASS - Usuario puede ver sus organizaciones  
- `activity_logs`: PASS o WARN - Usuario puede ver sus logs

## Verificación por Roles

### Como OWNER
- Puede ver/editar su organización
- Puede gestionar todos los miembros de su organización
- Puede ver todos los logs de su organización

### Como ADMIN  
- Puede gestionar miembros de su organización
- Puede ver logs de su organización
- No puede ver otras organizaciones

### Como EMPLOYEE
- Solo puede ver su perfil
- Solo puede ver sus propios logs
- No puede gestionar otros usuarios

## Comandos de Test desde Frontend

### Verificar organizaciones desde React
```typescript
const { organizations, currentOrg } = useCurrentOrganization();
console.log('Mis organizaciones:', organizations);
console.log('Organización actual:', currentOrg);
```

### Verificar RLS desde React
```typescript  
const { testResults, runTests } = useRLSVerification();
await runTests();
console.log('Resultados RLS:', testResults);
```

### Cambiar organización
```typescript
const success = await switchOrganization('org-uuid');
console.log('Cambio exitoso:', success);
```

## Alertas de Seguridad

⚠️ **IMPORTANTE**: Las siguientes advertencias deben resolverse:

1. **Security Definer View** - Revisar vistas con SECURITY DEFINER
2. **Function Search Path** - Asegurar que todas las funciones tengan `SET search_path = public`
3. **Auth OTP Expiry** - Configurar tiempos de expiración apropiados
4. **Password Protection** - Habilitar protección contra contraseñas filtradas

## Monitoreo Continuo

- Los triggers de audit logging se ejecutan automáticamente
- Revisar `activity_log` regularmente para actividad sospechosa  
- Ejecutar `test_rls_access()` periódicamente
- Verificar que las advertencias de seguridad se mantienen resueltas