# TurnoSmart - Sistema de Emails de Bienvenida

## Configuración Requerida

### 1. Configurar Resend.com

Para usar el sistema de emails de bienvenida, necesitas configurar Resend:

1. **Crear cuenta en Resend**: Ve a [https://resend.com](https://resend.com) y crea tu cuenta
2. **Validar dominio**: Configura y valida tu dominio en [https://resend.com/domains](https://resend.com/domains)
3. **Crear API Key**: Genera tu clave API en [https://resend.com/api-keys](https://resend.com/api-keys)
4. **Configurar secret**: Agrega `RESEND_API_KEY` en la configuración de Supabase

### 2. Edge Function Configurada

El edge function `send-welcome-email` está configurado para:
- ✅ Envío automático al completar registro
- ✅ Template React con diseño profesional
- ✅ Personalización con datos del usuario
- ✅ Manejo de errores sin interrumpir registro

## Archivos Implementados

### Edge Function
- `supabase/functions/send-welcome-email/index.ts` - Función principal
- `supabase/functions/send-welcome-email/_templates/welcome-email.tsx` - Template React Email

### Configuración
- `supabase/config.toml` - Configuración del edge function (público, sin JWT)

### Integración
- `src/pages/Register.tsx` - Llamada automática al completar registro

## Template del Email

El email de bienvenida incluye:

### Elementos Visuales
- 🎯 **Header profesional** con branding TurnoSmart
- 🎨 **Diseño responsive** compatible con todos los clientes de email
- 🔘 **Botón CTA** prominente para acceder al dashboard
- 📋 **Lista de características** del producto
- 💼 **Footer profesional** con información de contacto

### Personalización
- Nombre completo del usuario
- Nombre de la empresa/establecimiento
- URL específica del dashboard
- Información de contacto para soporte

### Contenido del Email
```
Subject: ¡Bienvenido a TurnoSmart, [FirstName]!

Contenido:
- Saludo personalizado
- Confirmación de cuenta creada para [CompanyName]
- Botón de acceso al dashboard
- Lista de características principales
- Información de soporte
- Disclaimer legal
```

## Flujo de Envío

### 1. Trigger Automático
Al completar el registro exitosamente en `Register.tsx`:

```typescript
// Send welcome email
try {
  await supabase.functions.invoke('send-welcome-email', {
    body: {
      firstName: registrationData.firstName,
      lastName: registrationData.lastName,
      email: registrationData.email,
      companyName: registrationData.companyName,
    }
  });
  console.log('Welcome email sent successfully');
} catch (emailError) {
  console.error('Error sending welcome email:', emailError);
  // No interrumpir el registro si falla el email
}
```

### 2. Procesamiento del Edge Function
- Validación de campos requeridos
- Renderizado del template React
- Envío vía Resend API
- Logging de resultados

### 3. Manejo de Errores
- ✅ **No bloquea registro**: Si falla el email, el usuario puede continuar
- ✅ **Logging detallado**: Errores registrados en consola
- ✅ **Reintentos automáticos**: Resend maneja reintentos internamente
- ✅ **Feedback visual**: Toast de confirmación en UI

## Configuración de Dominio

### Configuración Recomendada en Resend

```
Domain: turnosmart.com
From Address: bienvenida@turnosmart.com
Reply-To: soporte@turnosmart.com
```

### DNS Records Requeridos (Ejemplo)
```
Type: TXT
Name: turnosmart.com
Value: v=spf1 include:resend.com ~all

Type: CNAME  
Name: resend._domainkey.turnosmart.com
Value: resend._domainkey.resend.com
```

## Variables de Entorno Requeridas

En Supabase Edge Functions:
```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxx
SUPABASE_URL=https://povgwdbnyqdcygedcijl.supabase.co
```

## Monitoreo y Analytics

### Métricas Disponibles
- **Tasa de entrega**: Monitoreo en dashboard de Resend
- **Tasa de apertura**: Analytics de engagement 
- **Clicks en CTA**: Tracking de accesos al dashboard
- **Bounces/Rechazos**: Identificación de emails inválidos

### Logs del Sistema
```typescript
// Logs exitosos
console.log("Welcome email sent successfully:", emailResponse);

// Logs de error  
console.error("Error sending welcome email:", emailError);
```

## Personalización Futura

### Posibles Extensiones
1. **Templates múltiples**: Diferentes diseños por industria
2. **Emails de seguimiento**: Secuencia de onboarding
3. **Personalización por rol**: Contenido específico según cargo
4. **Multi-idioma**: Templates en diferentes idiomas
5. **A/B Testing**: Diferentes versiones para optimizar conversión

### Configuración de Templates
El template actual está en:
`supabase/functions/send-welcome-email/_templates/welcome-email.tsx`

Para crear nuevos templates:
1. Crear nuevo archivo `.tsx` en `_templates/`
2. Importar en `index.ts`
3. Agregar lógica de selección según criterios

## Troubleshooting

### Errores Comunes

**1. Email no se envía**
- ✅ Verificar `RESEND_API_KEY` configurada
- ✅ Confirmar dominio validado en Resend
- ✅ Revisar logs del edge function

**2. Email llega a spam**
- ✅ Configurar SPF/DKIM records correctamente
- ✅ Usar dominio propio (no resend.dev)
- ✅ Verificar reputación del dominio

**3. Template no se renderiza**
- ✅ Verificar sintaxis React en template
- ✅ Confirmar imports de `@react-email/components`
- ✅ Revisar props pasadas al template

### Comandos de Debug

```bash
# Ver logs del edge function
supabase functions logs send-welcome-email

# Test local del template
npm run dev:email

# Verificar configuración
supabase functions deploy send-welcome-email
```

## Estados del Sistema

### ✅ Implementado y Funcionando
- Edge function creado y configurado
- Template React Email diseñado
- Integración con flujo de registro
- Manejo de errores robusto
- Configuración de Supabase completa

### 🔄 Pendiente de Configuración
- **RESEND_API_KEY**: Debe proporcionarla el usuario
- **Dominio personalizado**: Opcional pero recomendado
- **DNS Records**: Para mejorar deliverability

### 🚀 Listo para Producción
Una vez configurada la API key de Resend, el sistema está listo para usarse en producción con:
- Envío automático de emails de bienvenida
- Design profesional y responsive  
- Integración transparente con el flujo de registro
- Monitoreo y logging completo