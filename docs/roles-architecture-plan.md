# 🏗️ Plan de Arquitectura Híbrida por Roles

**Estado:** 📋 Planificado - No implementar hasta completar Fase 6  
**Fecha de creación:** 2025-10-02  
**Objetivo:** Consolidar estrategia híbrida (URLs canónicas comunes + layouts/vistas separados por rol)

---

## 🎯 Visión General

### Problema Actual
- `EmployeeScheduleView` se filtra mediante condicionales dentro de componentes compartidos
- `MainLayout` actúa como layout universal con lógica condicional por rol
- Falta aislamiento arquitectural claro entre roles
- Dificulta mantenimiento y escalabilidad

### Solución Propuesta
**Estrategia Híbrida:**
- ✅ Mantener URLs canónicas comunes (`/mi-actividad`, `/turnosmart`, `/colaboradores`)
- ✅ Garantizar que cada rol tenga su propio layout + vistas específicas
- ✅ Componentes de rol viven exclusivamente en sus layouts correspondientes
- ✅ Guards de acceso por rol para prevenir fugas de componentes

---

## 📊 Arquitectura Target

### Principios
1. **URLs Compartidas, Componentes Aislados:** Misma ruta, diferentes vistas según rol
2. **Single Responsibility:** Cada layout tiene responsabilidad única para su rol
3. **Guards Explícitos:** Validación de acceso a nivel de componente y ruta
4. **Separación Física:** Estructura de carpetas refleja separación lógica

### Estructura de Carpetas Final

```
src/
├── components/
│   ├── guards/
│   │   └── RoleGuard.tsx                    ← ✨ Nuevo: Guard de roles
│   │
│   ├── layouts/
│   │   ├── EmployeeLayout.tsx               ← ✨ Nuevo: Layout EMPLOYEE
│   │   ├── ManagerLayout.tsx                ← ✨ Nuevo: Layout MANAGER/DIRECTOR
│   │   ├── AdminLayout.tsx                  ← ✨ Nuevo: Layout ADMIN/OWNER
│   │   └── MainLayout.tsx                   ← Mantener como fallback genérico
│   │
│   ├── employee/                            ← ✨ Nuevo: Componentes EMPLOYEE
│   │   ├── EmployeeScheduleView.tsx         ← Mover desde /components
│   │   ├── EmployeeActivityView.tsx         ← ✨ Nuevo: Wrapper con guard
│   │   ├── DashboardEmpleado.tsx            ← Mover desde /components
│   │   └── EmployeePreferences.tsx          ← Futuro
│   │
│   ├── manager/                             ← ✨ Nuevo: Componentes MANAGER
│   │   ├── ManagerActivityView.tsx          ← ✨ Nuevo
│   │   ├── DashboardManager.tsx             ← Mover desde /components
│   │   └── ManagerTeamView.tsx              ← Futuro
│   │
│   ├── admin/                               ← ✨ Nuevo: Componentes ADMIN/OWNER
│   │   ├── AdminActivityView.tsx            ← ✨ Nuevo
│   │   ├── DashboardAdministrator.tsx       ← Mover desde /components
│   │   ├── DashboardOwner.tsx               ← Mover desde /components
│   │   └── AdminAnalytics.tsx               ← Futuro
│   │
│   └── shared/                              ← Componentes compartidos entre roles
│       ├── HorizontalNav.tsx                ← Ya existe
│       ├── AppSidebar.tsx                   ← Ya existe
│       ├── MiActividadDashboard.tsx         ← Refactorizar sin condicionales
│       └── ...
│
├── pages/
│   └── MiActividad.tsx                      ← Usa layouts condicionales por rol
│
└── hooks/
    └── useUserRoleCanonical.tsx              ← Ya existe ✓
```

---

## 🔧 Implementación por Fases

### **FASE 1: Crear Guards de Rol** (30 min)

#### Objetivo
Implementar sistema de guards que valide acceso por rol

#### Tareas
1. **Crear `RoleGuard.tsx`** en `src/components/guards/`:
   ```typescript
   interface RoleGuardProps {
     children: React.ReactNode;
     allowedRoles: CanonicalRole[];
     fallbackPath?: string;
   }
   
   export function RoleGuard({ children, allowedRoles, fallbackPath = '/dashboard' }: RoleGuardProps) {
     const { role, loading } = useUserRoleCanonical();
     
     if (loading) return <LoadingSpinner />;
     if (!role || !allowedRoles.includes(role)) {
       return <Navigate to={fallbackPath} replace />;
     }
     
     return <>{children}</>;
   }
   ```

2. **Aplicar guards en `AppRoutes.tsx`**:
   ```typescript
   <Route 
     path="/mi-actividad" 
     element={
       <ProtectedRoute>
         <RoleGuard allowedRoles={["EMPLOYEE", "MANAGER", "ADMIN", "OWNER"]}>
           <MiActividad />
         </RoleGuard>
       </ProtectedRoute>
     } 
   />
   ```

#### Entregables
- ✅ `src/components/guards/RoleGuard.tsx` creado
- ✅ Guards aplicados en rutas principales
- ✅ Tests de acceso no autorizado

---

### **FASE 2: Separar Layouts por Rol** (45 min)

#### Objetivo
Crear layouts específicos para cada rol sin lógica condicional interna

#### Tareas
1. **Crear `EmployeeLayout.tsx`**:
   ```typescript
   export function EmployeeLayout({ children }: { children: React.ReactNode }) {
     return (
       <div className="min-h-screen bg-background">
         <HorizontalNav showSidebar={false} />
         <main className="container mx-auto py-6">
           {children}
         </main>
       </div>
     );
   }
   ```

2. **Crear `ManagerLayout.tsx`**:
   ```typescript
   export function ManagerLayout({ children }: { children: React.ReactNode }) {
     const { role } = useUserRoleCanonical();
     const showSidebar = role === "ADMIN" || role === "OWNER";
     
     return (
       <div className="min-h-screen bg-background">
         <HorizontalNav showSidebar={showSidebar} />
         {showSidebar && <AppSidebar />}
         <main className="container mx-auto py-6">
           {children}
         </main>
       </div>
     );
   }
   ```

3. **Crear `AdminLayout.tsx`**:
   ```typescript
   export function AdminLayout({ children }: { children: React.ReactNode }) {
     return (
       <div className="min-h-screen bg-background">
         <HorizontalNav showSidebar />
         <AppSidebar />
         <main className="container mx-auto py-6">
           {children}
         </main>
         <AdminFooter />
       </div>
     );
   }
   ```

4. **Modificar `MiActividad.tsx`**:
   ```typescript
   export default function MiActividad() {
     const { role } = useUserRoleCanonical();
     
     const getLayout = () => {
       switch (role) {
         case "EMPLOYEE":
           return EmployeeLayout;
         case "MANAGER":
         case "DIRECTOR":
           return ManagerLayout;
         case "ADMIN":
         case "OWNER":
           return AdminLayout;
         default:
           return MainLayout;
       }
     };
     
     const Layout = getLayout();
     
     return (
       <Layout>
         <MiActividadDashboard />
       </Layout>
     );
   }
   ```

#### Entregables
- ✅ 3 layouts específicos creados
- ✅ `MiActividad.tsx` usa layouts condicionales
- ✅ Sin lógica condicional dentro de cada layout

---

### **FASE 3: Reorganizar Componentes por Rol** (60 min)

#### Objetivo
Mover componentes a sus carpetas específicas de rol

#### Tareas
1. **Crear estructura de carpetas**:
   ```bash
   mkdir -p src/components/employee
   mkdir -p src/components/manager
   mkdir -p src/components/admin
   mkdir -p src/components/shared
   ```

2. **Mover componentes EMPLOYEE**:
   - `EmployeeScheduleView.tsx` → `employee/`
   - `DashboardEmpleado.tsx` → `employee/`

3. **Crear wrapper con guard `EmployeeActivityView.tsx`**:
   ```typescript
   export function EmployeeActivityView() {
     const { role } = useUserRoleCanonical();
     
     if (role !== "EMPLOYEE") {
       console.warn('EmployeeActivityView renderizado para rol no autorizado:', role);
       return null;
     }
     
     return <EmployeeScheduleView />;
   }
   ```

4. **Actualizar imports en toda la app**:
   - Buscar todas las referencias a componentes movidos
   - Actualizar paths: `@/components/X` → `@/components/employee/X`

#### Entregables
- ✅ Componentes organizados por carpetas de rol
- ✅ Wrappers con guards para vistas principales
- ✅ Todos los imports actualizados sin errores

---

### **FASE 4: Eliminar Condicionales en Componentes Compartidos** (30 min)

#### Objetivo
Refactorizar componentes compartidos para delegar a vistas específicas

#### Tareas
1. **Refactorizar `MiActividadDashboard.tsx`**:
   ```typescript
   // ANTES (con condicionales)
   export function MiActividadDashboard() {
     const { role } = useUserRoleCanonical();
     
     if (role === "EMPLOYEE") {
       return <EmployeeScheduleView />;
     }
     
     return <DefaultActivityView />;
   }
   
   // DESPUÉS (router puro)
   export function MiActividadDashboard() {
     const { role } = useUserRoleCanonical();
     
     switch (role) {
       case "EMPLOYEE":
         return <EmployeeActivityView />;
       case "MANAGER":
       case "DIRECTOR":
         return <ManagerActivityView />;
       case "ADMIN":
       case "OWNER":
         return <AdminActivityView />;
       default:
         return <DefaultActivityView />;
     }
   }
   ```

2. **Aplicar patrón a otros componentes compartidos**:
   - `DashboardView.tsx`
   - `UserProfile.tsx`
   - Cualquier componente con `if (role === ...)` interno

#### Entregables
- ✅ `MiActividadDashboard` sin condicionales internos
- ✅ Otros componentes compartidos refactorizados
- ✅ Delegación clara a vistas específicas

---

### **FASE 5: Testing y Validación** (30 min)

#### Objetivo
Verificar funcionamiento correcto y ausencia de regresiones

#### Checklist de Pruebas

**Acceso por rol:**
- [ ] `EMPLOYEE` solo ve `EmployeeScheduleView` en `/mi-actividad`
- [ ] `MANAGER` ve `ManagerActivityView` en `/mi-actividad`
- [ ] `ADMIN` ve `AdminActivityView` en `/mi-actividad`
- [ ] `OWNER` ve vistas correctas en todas las rutas

**Guards funcionando:**
- [ ] Intentar acceder a ruta no autorizada → redirige a `/dashboard`
- [ ] Guards no bloquean acceso legítimo
- [ ] Sin loops de redirección

**Layouts correctos:**
- [ ] `EMPLOYEE` no ve sidebar
- [ ] `MANAGER` ve sidebar si es admin
- [ ] `ADMIN` ve sidebar completo

**Sin regresiones:**
- [ ] Navegación principal funciona
- [ ] Rutas existentes no afectadas
- [ ] Estilos y diseño intactos
- [ ] 0 errores en consola
- [ ] TypeScript compila sin warnings

#### Entregables
- ✅ Checklist completado al 100%
- ✅ Capturas de pantalla de cada rol
- ✅ Video de flujo completo por rol

---

## 📈 Beneficios de esta Arquitectura

### Mantenibilidad
- ✅ Separación clara de responsabilidades
- ✅ Fácil localizar código por rol
- ✅ Cambios en un rol no afectan otros

### Escalabilidad
- ✅ Preparado para añadir más roles (ej: `SUPERVISOR`, `ACCOUNTANT`)
- ✅ Fácil añadir features por rol sin conflictos
- ✅ Componentes reutilizables vía `shared/`

### Seguridad
- ✅ Guards previenen acceso no autorizado
- ✅ Validación a nivel de componente y ruta
- ✅ Sin fugas de componentes entre roles

### Developer Experience
- ✅ Estructura intuitiva y predecible
- ✅ Menos condicionales = menos bugs
- ✅ TypeScript puede inferir mejor tipos por contexto

---

## ⏱️ Estimación de Tiempo Total

| Fase | Descripción | Tiempo Estimado |
|------|-------------|-----------------|
| 1 | Crear Guards de Rol | 30 min |
| 2 | Separar Layouts por Rol | 45 min |
| 3 | Reorganizar Componentes | 60 min |
| 4 | Eliminar Condicionales | 30 min |
| 5 | Testing y Validación | 30 min |
| **TOTAL** | **Implementación Completa** | **~3 horas** |

---

## 🚀 Próximos Pasos

1. ✅ Completar **Fase 6 del Roadmap actual** (Modal routes)
2. 📋 Revisar y aprobar este plan
3. 🏗️ Implementar **Fase 1 de este plan** (Guards)
4. 📊 Validar resultados antes de continuar
5. 🔄 Iterar fases 2-5 secuencialmente

---

## 📚 Referencias

- [useUserRoleCanonical Hook](../src/hooks/useUserRoleCanonical.tsx)
- [MainLayout Actual](../src/components/MainLayout.tsx)
- [AppRoutes Actual](../src/components/AppRoutes.tsx)
- [LEGACY_ROUTES.md](./LEGACY_ROUTES.md)

---

**Última actualización:** 2025-10-02  
**Autor:** TurnoSmart Engineering Team  
**Estado:** 📋 En revisión - No implementar hasta post-Fase 6
