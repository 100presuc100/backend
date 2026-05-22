import React from 'react';

export const PasswordReset = ({ resetLink }: { resetLink: string }) => (
  <div>
    <h1>Restablecer contraseña</h1>
    <p>Haz clic en el siguiente enlace para restablecer tu contraseña:</p>
    <a href={resetLink}>Restablecer contraseña</a>
  </div>
);
