# Arquitectura de Notificaciones Transaccionales

## Resumen
La capa de servicios utiliza `Resend` para el envío de correos, apoyándose en el paquete `@my-app/transactional` para los templates de React.

## Implementación
- **Servicio:** `ResendService.ts` maneja la lógica de envío.
- **Templates:** Definidos en `packages/transactional/src/templates/`.
