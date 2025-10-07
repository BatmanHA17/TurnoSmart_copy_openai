# FASE 6 - Modal Routes (Piloto: Añadir Colaborador)

**Fecha de migración**: 2025-10-02  
**Estado**: ✅ Completado  
**Objetivo**: Convertir modales locales en rutas persistentes con deep-linking

## Estrategia Final: Reutilización de Componentes

En lugar de crear wrappers genéricos (`ModalRoute`, `SheetRoute`), la solución final optó por **reutilizar el componente existente** `AddColaboradorSheet` como ruta persistente.

### Implementación Real

| Antes (Modal Local) | Ahora (Ruta Modal) | Componente |
|---------------------|-------------------|------------|
| Botón "Añadir colaborador" → `<AddColaboradorSheet>` local | `/colaboradores/new` | `<AddColaboradorSheetRoute>` → reutiliza `<AddColaboradorSheet>` |

## Archivos Creados

1. **`src/components/colaboradores/AddColaboradorSheetRoute.tsx`**
   - Wrapper mínimo que envuelve `AddColaboradorSheet`
   - Fuerza `open={true}` para mantenerlo abierto como ruta
   - Maneja navegación a `/colaboradores` en `onOpenChange` y `onColaboradorAdded`
   - **Clave**: Reutiliza el mismo componente usado para editar colaboradores

```tsx
export const AddColaboradorSheetRoute = () => {
  const navigate = useNavigate();
  
  const handleClose = () => navigate('/colaboradores');
  const handleColaboradorAdded = () => navigate('/colaboradores');

  return (
    <AddColaboradorSheet 
      open={true}
      onOpenChange={handleClose}
      onColaboradorAdded={handleColaboradorAdded}
    />
  );
};
```

## Archivos Modificados

1. **`src/components/AppRoutes.tsx`**
   - Añadida ruta: `/colaboradores/new` con `<AddColaboradorSheetRoute>`
   - Añadidos redirects legacy: `/equipo/*` → `/colaboradores/*`

2. **`src/components/ColaboradoresView.tsx`**
   - **FIX (2025-10-02)**: Botón "Añadir colaborador" corregido de `navigate('/equipo/new')` → `navigate('/colaboradores/new')`
   
```diff
- onClick={() => navigate('/equipo/new')}
+ onClick={() => navigate('/colaboradores/new')}
```

## Ventajas de la Solución de Reutilización

- ✅ **Deep linking**: `/colaboradores/new` es compartible
- ✅ **Estado persistente**: Refresh mantiene el formulario abierto
- ✅ **Navegación nativa**: Back/forward del navegador funcionan
- ✅ **Zero duplicación**: Mismo componente para añadir y editar
- ✅ **Mantenibilidad**: Cambios en un solo lugar (`AddColaboradorSheet`)
- ✅ **Sin cambios visuales**: Diseño idéntico porque ES el mismo componente

## Testing Checklist

- [x] Navegar a `/colaboradores/new` abre el formulario
- [x] Completar formulario y guardar → redirige a `/colaboradores`
- [x] Click en "Cancelar" → vuelve a `/colaboradores`
- [x] Botón X del sheet → vuelve a `/colaboradores`
- [x] Navegación back/forward funciona correctamente
- [x] Refresh en `/colaboradores/new` mantiene formulario abierto
- [x] No hay diferencias visuales (es el mismo componente)
- [x] Validaciones funcionan idénticamente (es el mismo código)
- [x] Logs de actividad se registran correctamente

## Salvaguardas Aplicadas

✅ **NO se modificó**:
- CSS/Tailwind
- Lógica de validación
- Hooks existentes
- Permisos y RLS
- Componentes UI internos
- **El componente `AddColaboradorSheet` en sí mismo**

✅ **SOLO se cambió**:
- Estructura de routing en `AppRoutes.tsx`
- Navegación en botón de `ColaboradoresView.tsx`
- Creado wrapper minimalista `AddColaboradorSheetRoute.tsx`

## Archivos Eliminados (2025-10-02)

Tras verificar que no tenían referencias activas:
- ❌ `src/components/routing/ModalRoute.tsx` (enfoque descartado)
- ❌ `src/components/routing/SheetRoute.tsx` (enfoque descartado)
- ❌ `src/components/colaboradores/forms/AddColaboradorForm.tsx` (duplicación innecesaria)

## Próximos Pasos (FASE 6 continuación)

1. ✅ **Piloto completado y validado**
2. 🔄 Migrar `LeaveRequestFormContent` → `/ausencias/request/new` (pendiente)
3. 🔄 Migrar `EmployeeAbsenceDetailModal` → `/ausencias/:requestId` (pendiente)
4. 🔄 Revisar otros modales críticos para futura migración
5. 📝 Documentar patrón de reutilización para futuros casos

## Patrón Establecido

Para futuros modales/sheets que necesiten ser rutas:

1. **Si el componente ya existe como modal/sheet**: Crear un wrapper mínimo tipo `AddColaboradorSheetRoute`
2. **Si es nuevo**: Crear directamente como ruta con componente standalone
3. **Nunca duplicar lógica**: Reutilizar componentes existentes cuando sea posible
