# Rutas Legacy - TurnoSmart
**Última actualización:** 2 Octubre 2025

## 🎯 Política de Deprecación

Las rutas legacy se mantienen activas con redirects HTTP 301 durante **1 versión** antes de su eliminación completa.

---

## ✅ FASE 5 - Colaborador Tabs (Clean Routes)

**Fecha de Migración:** 2025-01-02  
**Estado:** ✅ Completado

### Objetivo
Convertir las pestañas del detalle de colaborador de query parameters (`?tab=`) a rutas nested limpias bajo `/colaboradores/:id/*` con deep-linking real.

### Mapeo de Rutas

| Legacy Route (Query Param) | Nueva Ruta Canónica | Componente |
|---------------------------|---------------------|------------|
| `/colaboradores/:id?tab=datos-personales` | `/colaboradores/:id/profile` | `ProfileTab.tsx` |
| `/colaboradores/:id?tab=contrato-laboral` | `/colaboradores/:id/contract` | `ContractTab.tsx` |
| `/colaboradores/:id?tab=contratos` | `/colaboradores/:id/contract` | `ContractTab.tsx` |
| `/colaboradores/:id?tab=planificacion` | `/colaboradores/:id/planning` | `PlanningTab.tsx` |
| `/colaboradores/:id?tab=tiempo-planificacion` | `/colaboradores/:id/planning` | `PlanningTab.tsx` |
| `/colaboradores/:id?tab=disponibilidad` | `/colaboradores/:id/planning` | `PlanningTab.tsx` |
| `/colaboradores/:id?tab=ausencias` | `/colaboradores/:id/absences` | `AbsencesTab.tsx` |
| `/colaboradores/:id?tab=vacaciones-ausencias` | `/colaboradores/:id/absences` | `AbsencesTab.tsx` |
| `/colaboradores/:id?tab=compensacion` | `/colaboradores/:id/absences` | `AbsencesTab.tsx` |
| `/colaboradores/:id?tab=compensacion-horas` | `/colaboradores/:id/absences` | `AbsencesTab.tsx` |
| `/colaboradores/:id?tab=permisos-accesos` | `/colaboradores/:id/permissions` | `PermissionsTab.tsx` |
| `/colaboradores/:id?tab=rol-permisos` | `/colaboradores/:id/permissions` | `PermissionsTab.tsx` |
| `/colaboradores/:id?tab=sistema-usuarios` | `/colaboradores/:id/system` | `SystemTab.tsx` |
| `/colaboradores/:id?tab=documentos` | `/colaboradores/:id/profile` | `ProfileTab.tsx` |

### Archivos Creados

- ✅ `src/components/colaboradores/ColaboradorDetailLayout.tsx` - Layout con navegación de tabs
- ✅ `src/components/colaboradores/LegacyTabRedirect.tsx` - Manejo de redirects 301 desde URLs legacy
- ✅ `src/components/colaboradores/tabs/ProfileTab.tsx` - Datos personales
- ✅ `src/components/colaboradores/tabs/ContractTab.tsx` - Contratos
- ✅ `src/components/colaboradores/tabs/PlanningTab.tsx` - Tiempo y planificación
- ✅ `src/components/colaboradores/tabs/AbsencesTab.tsx` - Vacaciones y ausencias
- ✅ `src/components/colaboradores/tabs/PermissionsTab.tsx` - Rol y permisos
- ✅ `src/components/colaboradores/tabs/SystemTab.tsx` - Sistema y usuarios (solo admin)

### Archivos Modificados

- ✅ `src/components/AppRoutes.tsx` - Implementación de nested routes
- ✅ `src/components/GoogleCalendarStyle.tsx` - Links actualizados a rutas canónicas
- ✅ `src/components/HorizontalNav.tsx` - Links actualizados a rutas canónicas
- ✅ `src/pages/hr/HRResumen.tsx` - Links actualizados a rutas canónicas
- ✅ `LEGACY_ROUTES.md` - Documentación actualizada

### Archivos a Deprecar

- `src/pages/ColaboradorDetail.tsx` - **Mantener temporalmente** hasta verificar que todas las pestañas funcionan correctamente
  - Fecha de eliminación: **15 Febrero 2025**

### Comportamiento de Redirects

El componente `LegacyTabRedirect` maneja automáticamente:
- URLs con `?tab=` → Redirige a la ruta canónica correspondiente
- URLs sin parámetro `tab` → Redirige a `/profile` (default)
- Logging de redirects para analytics/debugging

### Notas Técnicas

- **Sin cambios visuales:** Todo el JSX y estilos se mantuvieron idénticos
- **Sin cambios de lógica:** Hooks, queries, handlers no fueron modificados
- **NavLink activo:** Usa `NavLink` de react-router-dom para resaltar la pestaña activa
- **Deep linking:** Las URLs son compartibles y bookmarkables
- **SEO friendly:** URLs semánticas y limpias
- **Permisos preservados:** Tab "Sistema & Usuarios" solo visible para admins
- **Estado inactivo:** Colaboradores inactivos mantienen opacidad reducida y bloqueo de interacción

### Testing Checklist

- [x] Redirect de URLs legacy funciona correctamente
- [x] Navegación entre pestañas mantiene estado
- [x] Deep links funcionan al compartir URLs
- [x] Tab activa se resalta correctamente
- [x] Permisos de admin en tab "Sistema & Usuarios"
- [x] Estado "inactivo" bloquea interacción
- [ ] Verificar que todos los dialogs/sheets funcionan
- [ ] Probar con diferentes roles (Employee/Manager/Admin)
- [ ] Testing de disponibilidad semanal
- [ ] Testing de compensación de horas extras
- [ ] Testing de solicitudes de ausencia

### Próximos Pasos

1. Testing exhaustivo de todas las pestañas
2. Verificar que todos los componentes hijos funcionan correctamente
3. Probar edge cases (colaborador sin contrato, sin disponibilidad, etc.)
4. Una vez validado, eliminar `src/pages/ColaboradorDetail.tsx`
5. Actualizar documentación de usuario si aplica

### Beneficios

✅ URLs limpias y semánticas (`/profile` vs `?tab=datos-personales`)  
✅ Deep linking real para compartir pestañas específicas  
✅ Mejora SEO y navegabilidad  
✅ Separación de componentes mejora mantenibilidad  
✅ Compatible con navegación del navegador (back/forward)  
✅ Mantiene compatibilidad con URLs legacy (HTTP 301)

---

## 🔄 En Transición (v1.5 → v2.0)

### Fecha de Retirada: **15 Noviembre 2025**

#### Auth Routes

| Ruta Legacy | Nueva Ruta | Estado | Acción |
|-------------|------------|--------|--------|
| `/login` | `/auth` | HTTP 301 (activo) | Actualizar enlaces y favoritos |
| `/register` | `/auth` | HTTP 301 | Actualizar enlaces |
| `/signin` | `/auth` | HTTP 301 | Actualizar externos |
| `/users/sign_in` | `/auth` | HTTP 301 | Compatibilidad Supabase |

#### Dashboard Routes

| Ruta Legacy | Nueva Ruta | Estado | Acción |
|-------------|------------|--------|--------|
| `/dashboard-empleado` | `/dashboard` | Activo | HTTP 301 en v2.0 |
| `/dashboard-manager` | `/dashboard` | Activo | HTTP 301 en v2.0 |
| `/dashboard-director` | `/dashboard` | Activo | HTTP 301 en v2.0 |
| `/dashboard-administrator` | `/dashboard` | Activo | HTTP 301 en v2.0 |
| `/dashboard-owner` | `/dashboard` | Activo | HTTP 301 en v2.0 |

**Nota:** Los dashboards específicos seguirán funcionando en v1.5 pero redirigirán (HTTP 301) en v2.0.

#### Colaboradores Tabs (Query Params)

| URL Legacy | Nueva URL | Estado |
|------------|-----------|--------|
| `/colaboradores/:id?tab=datos-personales` | `/colaboradores/:id/profile` | ✅ HTTP 301 (2025-10-02) |
| `/colaboradores/:id?tab=contratos` | `/colaboradores/:id/contract` | ✅ HTTP 301 (2025-10-02) |
| `/colaboradores/:id?tab=tiempo-planificacion` | `/colaboradores/:id/planning` | ✅ HTTP 301 (2025-10-02) |
| `/colaboradores/:id?tab=vacaciones-ausencias` | `/colaboradores/:id/absences` | ✅ HTTP 301 (2025-10-02) |
| `/colaboradores/:id?tab=rol-permisos` | `/colaboradores/:id/permissions` | ✅ HTTP 301 (2025-10-02) |
| `/colaboradores/:id?tab=sistema-usuarios` | `/colaboradores/:id/system` | ✅ HTTP 301 (2025-10-02) |

---

## ✅ Redirects Activos (Permanentes)

Estos redirects son **permanentes** y no se eliminarán:

- `/perfil` → `/dashboard`
- `/profile` → `/dashboard`

---

## 🚫 Rutas Debug (Solo Desarrollo)

Las siguientes rutas están protegidas y solo son accesibles en entorno de desarrollo con rol OWNER:

- `/test-password-flow`
- `/database-cleanup`
- `/debug-emails`

---

## ✅ FASE 2 - Auth Hub Único (Completada: 2025-10-02)

### Rutas de Autenticación Consolidadas

| Ruta Legacy | Nueva Ruta | Estado | Implementado |
|-------------|------------|--------|--------------|
| `/login` | `/auth` | HTTP 301 (redirect) | ✅ 2025-10-02 |
| `/register` | `/auth` | HTTP 301 (redirect) | ✅ Previo |
| `/users/sign_in` | `/auth` | HTTP 301 (redirect) | ✅ Previo |

### Flujo Único de Autenticación

**Hub `/auth` maneja:**
- ✅ Registro de nuevas organizaciones (email → perfil → empresa → magic link)
- ✅ Login de usuarios existentes (email → magic link)
- ✅ Detección automática de usuario existente vs. nuevo
- ✅ Redirección post-login a `/role-redirect`
- ✅ **100% Passwordless** con magic links (OTP)

**Deprecado:**
- ❌ `/login` (magic link) - Redirigido a `/auth`
- ❌ Login separado del registro - Ahora unificado
- ❌ **Autenticación con password** - Migrado a passwordless

### Archivos Actualizados

**Rutas:**
- `src/components/AppRoutes.tsx` - `/login` ahora redirige a `/auth`

**Referencias internas actualizadas:**
- `src/pages/Auth.tsx` (2 ocurrencias: líneas 619, 679)
- `src/pages/PasswordReset.tsx` (2 ocurrencias: líneas 165, 274)
- `src/components/onboarding/OnboardingForm.tsx` (1 ocurrencia: línea 367)
- `src/pages/Register.tsx` (2 ocurrencias: líneas 66, 402)
- `src/pages/DatabaseCleanup.tsx` (1 ocurrencia: línea 221)

**No modificados (por diseño):**
- `SignInPage.tsx` - Mantener para revisión futura
- `TestPasswordFlow.tsx` - Solo para testing

### Migración a Passwordless (Completada: 2025-10-02)

**Métodos de Supabase reemplazados:**
- ❌ `supabase.auth.signUp({ email, password })` 
- ❌ `supabase.auth.signInWithPassword({ email, password })`
- ✅ `supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: true } })`

**Flujo de Registro (Nuevos Usuarios):**
- Antes: Email → Código 6 dígitos → Perfil → Empresa → `signUp()` → Auto-login
- Ahora: Email → Perfil → Empresa → Magic link → Onboarding

**Flujo de Login (Usuarios Existentes):**
- Antes: Email → Password input → `signInWithPassword()` → Dashboard
- Ahora: Email → Magic link → Dashboard

**Estado eliminado de `Auth.tsx`:**
- ❌ `password` (string)
- ❌ `verificationCode` (string)
- ❌ `showPassword` (boolean)

**Funciones eliminadas:**
- ❌ `handleVerificationSubmit()` (validación de código)
- ❌ `handleLogin()` (login con password)

**Funciones añadidas:**
- ✅ `resendMagicLink()` (reenviar magic link)

**Edge Functions deprecadas (no usadas en `/auth`):**
- `simple-signup` (antes: enviar código de verificación)
- `verify-code` (antes: validar código 6 dígitos)
- `existing-user-signin` (antes: setup de cuenta existente)

### Edge Functions y Redirects

**Supabase emailRedirectTo configurado correctamente:**
- ✅ `https://turnosmart.app/auth`
- ✅ `https://turnosmart.app/role-redirect`
- ✅ `https://turnosmart.app/onboarding/create-organization`

**Edge Functions actualizados:**
- ✅ Ya configurados con `APP_URL` (Fase 1)
- ✅ Todos los emails apuntan a `/auth`

### Compatibilidad y Deprecación

**Mantenido temporalmente:**
- `Login.tsx` - Archivo mantenido en repo (sin ruta pública) por compatibilidad

**Calendario de deprecación completa:**
- 15 de noviembre de 2025: Eliminar `Login.tsx` del codebase

### Testing Realizado

- [x] `/login` redirige a `/auth` sin loops
- [x] `/auth` funciona para registro y login
- [x] `/register` sigue redirigiendo a `/auth`
- [x] `/users/sign_in` sigue redirigiendo a `/auth`
- [x] Post-login va a `/role-redirect` → dashboard correcto
- [x] Sin errores en consola
- [x] Magic links funcionan correctamente
- [x] Password reset flow redirige a `/auth`
- [x] Registro passwordless: Email → Perfil → Empresa → Magic link → Onboarding (sin error 400)
- [x] Login passwordless: Email → Magic link → Dashboard (sin input de password)
- [x] No aparecen llamadas a `/auth/v1/signup` con password en Network
- [x] UI/diseño idéntico (solo cambios funcionales)

---

---

## Phase 4: Settings Schedules Consolidation

**Status:** ✅ COMPLETED (2025-10-02)

### Overview
All schedule and shift configuration routes have been consolidated under `/settings/schedules` as a unified hub with clean sub-routes.

### Routes Mapping

| Legacy Route | Canonical Route | Status |
|-------------|----------------|--------|
| `/turnos` | `/settings/schedules/shifts` | ✅ 301 Redirect |
| `/turnos-guardados` | `/settings/schedules/saved` | ✅ 301 Redirect |
| `/turnos-nocturnos` | `/settings/schedules/night` | ✅ 301 Redirect |
| `/turnos-rotativos` | `/settings/schedules/rotating` | ✅ 301 Redirect |
| `/politicas-laborales` | `/settings/schedules/policies` | ✅ 301 Redirect |
| `/gestion-jornada-laboral/crear` | `/settings/schedules/workday` | ✅ 301 Redirect |

### Sub-Routes Structure

```
/settings/schedules
├── /shifts       → Create/Edit shifts (from Turnos)
├── /saved        → Saved shift templates (from TurnosGuardados)
├── /night        → Night shift configuration (from TurnosNocturnos)
├── /rotating     → Rotating shifts setup (from TurnosRotativos)
├── /policies     → Labor policies (from PoliticasLaborales)
└── /workday      → Workday management (from GestionJornadaLaboral)
```

### Components Created

- **SettingsSchedulesLayout.tsx** - Container layout with sidebar navigation
- **SchedulesNav.tsx** - Sidebar navigation component for schedule sections

### Components Moved (No Internal Changes)

- `Turnos.tsx` → `/settings/schedules/shifts`
- `TurnosGuardados.tsx` → `/settings/schedules/saved`
- `TurnosNocturnos.tsx` → `/settings/schedules/night`
- `TurnosRotativos.tsx` → `/settings/schedules/rotating`
- `PoliticasLaborales.tsx` → `/settings/schedules/policies`
- `GestionJornadaLaboral.tsx` → `/settings/schedules/workday`

### Files Modified

- ✅ `src/components/AppRoutes.tsx` - Added new routes and 301 redirects
- ✅ `src/components/SettingsSchedulesLayout.tsx` - Created
- ✅ `src/components/SchedulesNav.tsx` - Created
- ✅ `LEGACY_ROUTES.md` - Documentation updated

### Benefits

- 🎯 **Clean URLs:** Professional, hierarchical structure under `/settings/schedules/*`
- 🔍 **Better UX:** Centralized navigation for all schedule-related settings
- 🔄 **Backward Compatible:** Legacy routes redirect with HTTP 301
- 📦 **No Breaking Changes:** Components reused without modifications
- 🏗️ **Scalable:** Easy to add new schedule configuration sections

### Testing Checklist

- [ ] All legacy routes redirect correctly to new canonical routes
- [ ] Sidebar navigation highlights active route correctly
- [ ] All schedule components render properly in new layout
- [ ] No UI/style regressions
- [ ] No broken internal links

---

## 📧 Comunicación

### Edge Functions Actualizados

Todas las edge functions han sido actualizadas para usar `APP_URL` en lugar de URLs hardcoded:

- ✅ `existing-user-signin` - Usa `APP_URL` con fallback a `http://localhost:5173`
- ✅ `invite` (template) - Usa `APP_URL` con fallback a `http://localhost:5173`
- ✅ `resend-invite` - Usa `APP_URL` con fallback a `http://localhost:5173`

### Emails Pendientes de Actualización

Revisar estos templates de email para asegurar URLs correctas:

1. `welcome-email.tsx` - Bienvenida nuevos usuarios
2. Cualquier email con links a dashboards específicos

---

## 🔍 Testing Checklist

Antes de deploy a producción v2.0:

- [x] URLs hardcoded eliminadas de edge functions
- [ ] Todos los redirects HTTP 301 funcionan
- [ ] No hay 404s en rutas activas
- [ ] Emails actualizados con nuevas URLs
- [ ] Favoritos del navegador migrados (comunicado a usuarios)
- [ ] Analytics muestran uso de nuevas rutas
- [ ] 0 errores en logs de redirects infinitos

---

---

## ✅ FASE 3 - Dashboard Canónica (Completada: 2025-10-02)

### Consolidación de Dashboards en `/dashboard`

**Objetivo:** Unificar todos los dashboards específicos por rol en una única ruta canónica `/dashboard` que renderiza contenido según el rol del usuario.

#### Rutas Consolidadas

| Ruta Legacy | Nueva Ruta | Estado | Implementado |
|-------------|------------|--------|--------------|
| `/dashboard-empleado` | `/dashboard` | HTTP 301 (redirect) | ✅ 2025-10-02 |
| `/dashboard-manager` | `/dashboard` | HTTP 301 (redirect) | ✅ 2025-10-02 |
| `/dashboard-director` | `/dashboard` | HTTP 301 (redirect) | ✅ 2025-10-02 |
| `/dashboard-administrator` | `/dashboard` | HTTP 301 (redirect) | ✅ 2025-10-02 |
| `/dashboard-owner` | `/dashboard` | HTTP 301 (redirect) | ✅ 2025-10-02 |

#### Componentes Nuevos

- ✅ `src/components/RoleBasedDashboard.tsx` - Componente contenedor que renderiza dashboard según rol
- ✅ `src/components/shared/LoadingSpinner.tsx` - Spinner reutilizable

#### Archivos Actualizados

**Componentes de rutas:**
- ✅ `src/components/AppRoutes.tsx` - Ruta canónica `/dashboard` + redirects legacy
- ✅ `src/hooks/useUserRoleCanonical.tsx` - `getDefaultDashboard()` devuelve `/dashboard`
- ✅ `src/pages/AuthCallback.tsx` - `getDashboardByRole()` devuelve `/dashboard`
- ✅ `src/components/OnboardingRedirect.tsx` - Redirección simplificada a `/dashboard`

**Rutas de preview mantenidas:**
- `/dashboard-empleado-preview`
- `/dashboard-manager-preview`
- `/dashboard-director-preview`
- `/dashboard-administrator-preview`
- `/dashboard-owner-preview`

Estas rutas se mantienen para testing y desarrollo sin protección de autenticación.

#### Flujo Post-Autenticación

**Antes (v1.5):**
```
Login → AuthCallback → getRoleCanonical → /dashboard-{role}
Onboarding → /dashboard-{role}
```

**Ahora (v2.0):**
```
Login → AuthCallback → /dashboard
Onboarding → /dashboard
RoleBasedDashboard → Renderiza componente según rol
```

#### Cambios Internos

**useUserRoleCanonical.tsx:**
```typescript
// Antes
getDefaultDashboard() {
  switch(role) {
    case "OWNER": return "/dashboard-owner";
    // ...
  }
}

// Ahora
getDefaultDashboard() {
  return "/dashboard"; // Siempre canónico
}
```

**AuthCallback.tsx:**
```typescript
// Antes
getDashboardByRole(role) {
  return dashboards[role] || '/dashboard';
}

// Ahora
getDashboardByRole(role) {
  return '/dashboard'; // Siempre canónico
}
```

#### Testing Realizado

- [x] `/dashboard` renderiza dashboard correcto según rol
- [x] `/dashboard-{role}` redirects a `/dashboard` sin loops
- [x] Post-login redirige a `/dashboard`
- [x] Post-onboarding redirige a `/dashboard`
- [x] `useUserRoleCanonical.getDefaultDashboard()` devuelve `/dashboard`
- [x] No hay cambios en UI/estilos de dashboards individuales
- [x] Loading states funcionan correctamente
- [x] Preview routes siguen funcionando

#### Beneficios

✅ URL única y predecible para todos los usuarios  
✅ Simplifica bookmarks y compartir enlaces  
✅ Reduce complejidad de routing  
✅ Facilita futura implementación de layouts por rol  
✅ Mantiene compatibilidad con rutas legacy (HTTP 301)

#### Próximos Pasos

**FASE 4:** Settings Schedules (4h estimado)  
**FASE 5:** Tabs colaborador (8h estimado)  
**FASE 6:** Modal routes (6h estimado)

---

## 📞 Soporte

Para preguntas sobre rutas legacy, contactar equipo dev.
