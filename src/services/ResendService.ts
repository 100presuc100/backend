import { Resend } from 'resend';
import { PasswordReset } from '@my-app/transactional';

const resend = new Resend(process.env.RESEND_API_KEY);

export const ResendService = {
  async sendPasswordReset(email: string, token: string) {
    const resetLink = `${process.env.SITE_URL}/reset-password?token=${token}`;
    await resend.emails.send({
      from: process.env.FROM_EMAIL || 'noreply@yourdomain.com',
      to: email,
      subject: 'Restablecer tu contraseña',
      react: PasswordReset({ resetLink }),
    });
  },
};
