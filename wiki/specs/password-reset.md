# Especificación de Recuperación de Contraseña

## Descripción
Funcionalidad para permitir a los usuarios restablecer su contraseña mediante el envío de un correo electrónico.

## Flujo
1. El usuario solicita restablecer la contraseña ingresando su correo.
2. El sistema genera un token único.
3. Se envía un correo utilizando `ResendService` con un enlace que incluye el token.
4. El usuario hace clic en el enlace y es redirigido al frontend para establecer la nueva contraseña.
