import nodemailer from 'nodemailer';
// import { generateInvitationToken } from '@pwa-dashboard/shared';

export class EmailService {
  private transporter!: nodemailer.Transporter;

  constructor() {
    this.initializeTransporter();
  }

  private initializeTransporter(): void {
    try {
      console.log('🔧 Inicializando EmailService...');
      
      const emailProviderApiKey = process.env.EMAIL_PROVIDER_API_KEY;
      const emailFrom = process.env.EMAIL_FROM || 'Soporte App <no-reply@tu-dominio.com>';
      
      console.log('📋 Variables de entorno:');
      console.log('  - EMAIL_PROVIDER_API_KEY:', emailProviderApiKey ? '✅ Configurada' : '❌ No configurada');
      console.log('  - EMAIL_FROM:', emailFrom);

      if (!emailProviderApiKey) {
        console.log('⚠️  Email service disabled: No API key provided');
        console.log('💡 Para habilitar el servicio de email, configura EMAIL_PROVIDER_API_KEY en tu archivo .env');
        return;
      }

      console.log('🔌 Creando transporter con SendGrid...');
      
      // Configuración para SendGrid (puedes cambiar por otro proveedor)
      this.transporter = nodemailer.createTransport({
        service: 'SendGrid',
        auth: {
          user: 'apikey',
          pass: emailProviderApiKey,
        },
      });

      console.log('✅ Email service initialized successfully');
      console.log('📧 Configuración:');
      console.log('  - Proveedor: SendGrid');
      console.log('  - Usuario: apikey');
      console.log('  - From: ' + emailFrom);
      
    } catch (error: any) {
      console.error('❌ Error initializing email service:');
      console.error('  - Tipo de error:', error?.constructor?.name || 'Unknown');
      console.error('  - Mensaje:', error?.message || 'No message available');
      console.error('  - Stack:', error?.stack || 'No stack available');
      throw error;
    }
  }

  async sendInvitationEmail(
    email: string,
    nombre: string,
    invitationToken: string
  ): Promise<void> {
    try {
      console.log('📧 Iniciando envío de email de invitación...');
      console.log('📋 Datos de la invitación:');
      console.log('  - Email destino:', email);
      console.log('  - Nombre:', nombre);
      console.log('  - Token:', invitationToken.substring(0, 10) + '...');

      if (!this.transporter) {
        console.log('⚠️  Email service disabled: Would send invitation to', email);
        console.log('💡 Para habilitar el envío de emails, configura EMAIL_PROVIDER_API_KEY');
        return;
      }

      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
      const invitationUrl = `${frontendUrl}/aceptar-invitacion?token=${invitationToken}`;
      
      console.log('🔗 URL de invitación generada:', invitationUrl);

      // Usar un email verificado por defecto si no se especifica uno
      const verifiedFromEmail = process.env.EMAIL_FROM || 'noreply@sendgrid.com';
      
      const mailOptions = {
        from: verifiedFromEmail,
        to: email,
        subject: 'Invitación para unirte a la aplicación',
        html: this.getInvitationEmailTemplate(nombre, invitationUrl),
        text: this.getInvitationEmailText(nombre, invitationUrl),
      };

      console.log('📤 Configuración del email:');
      console.log('  - From:', mailOptions.from);
      console.log('  - To:', mailOptions.to);
      console.log('  - Subject:', mailOptions.subject);
      console.log('  - Frontend URL:', frontendUrl);
      console.log('💡 Nota: Asegúrate de que el email "From" esté verificado en SendGrid');

      console.log('🚀 Enviando email...');
      const result = await this.transporter.sendMail(mailOptions);
      
      console.log('✅ Invitation email sent successfully to', email);
      console.log('📊 Resultado del envío:', {
        messageId: result.messageId,
        accepted: result.accepted,
        rejected: result.rejected,
        response: result.response
      });
      
    } catch (error: any) {
      console.error('❌ Error sending invitation email:');
      console.error('  - Email destino:', email);
      console.error('  - Tipo de error:', error?.constructor?.name || 'Unknown');
      console.error('  - Mensaje:', error?.message || 'No message available');
      console.error('  - Código:', error?.code || 'No code available');
      console.error('  - Stack:', error?.stack || 'No stack available');
      
      // Logs específicos para errores comunes
      if (error?.code === 'EAUTH') {
        console.error('🔐 Error de autenticación: Verifica tu API key de SendGrid');
      } else if (error?.code === 'ECONNECTION') {
        console.error('🌐 Error de conexión: Verifica tu conexión a internet');
      } else if (error?.code === 'ETIMEDOUT') {
        console.error('⏰ Timeout: El servidor de email tardó demasiado en responder');
      }
      
      throw error;
    }
  }

  async sendWelcomeEmail(email: string, nombre: string): Promise<void> {
    try {
      console.log('📧 Iniciando envío de email de bienvenida...');
      console.log('📋 Datos del email de bienvenida:');
      console.log('  - Email destino:', email);
      console.log('  - Nombre:', nombre);

      if (!this.transporter) {
        console.log('⚠️  Email service disabled: Would send welcome email to', email);
        console.log('💡 Para habilitar el envío de emails, configura EMAIL_PROVIDER_API_KEY');
        return;
      }

      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

      // Usar un email verificado por defecto si no se especifica uno
      const verifiedFromEmail = process.env.EMAIL_FROM || 'noreply@sendgrid.com';
      
      const mailOptions = {
        from: verifiedFromEmail,
        to: email,
        subject: '¡Bienvenido a la aplicación!',
        html: this.getWelcomeEmailTemplate(nombre, frontendUrl),
        text: this.getWelcomeEmailText(nombre, frontendUrl),
      };

      console.log('📤 Configuración del email de bienvenida:');
      console.log('  - From:', mailOptions.from);
      console.log('  - To:', mailOptions.to);
      console.log('  - Subject:', mailOptions.subject);
      console.log('  - Frontend URL:', frontendUrl);

      console.log('🚀 Enviando email de bienvenida...');
      const result = await this.transporter.sendMail(mailOptions);
      
      console.log('✅ Welcome email sent successfully to', email);
      console.log('📊 Resultado del envío:', {
        messageId: result.messageId,
        accepted: result.accepted,
        rejected: result.rejected,
        response: result.response
      });
      
    } catch (error: any) {
      console.error('❌ Error sending welcome email:');
      console.error('  - Email destino:', email);
      console.error('  - Tipo de error:', error?.constructor?.name || 'Unknown');
      console.error('  - Mensaje:', error?.message || 'No message available');
      console.error('  - Código:', error?.code || 'No code available');
      console.error('  - Stack:', error?.stack || 'No stack available');
      
      // Logs específicos para errores comunes
      if (error?.code === 'EAUTH') {
        console.error('🔐 Error de autenticación: Verifica tu API key de SendGrid');
      } else if (error?.code === 'ECONNECTION') {
        console.error('🌐 Error de conexión: Verifica tu conexión a internet');
      } else if (error?.code === 'ETIMEDOUT') {
        console.error('⏰ Timeout: El servidor de email tardó demasiado en responder');
      }
      
      throw error;
    }
  }

  private getInvitationEmailTemplate(nombre: string, invitationUrl: string): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Invitación a la aplicación</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #1976d2; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background-color: #f9f9f9; }
            .button { display: inline-block; background-color: #1976d2; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin: 20px 0; }
            .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>¡Te han invitado!</h1>
            </div>
            <div class="content">
              <h2>Hola ${nombre},</h2>
              <p>Has sido invitado a unirte a nuestra aplicación de gestión de trabajos.</p>
              <p>Para aceptar la invitación y crear tu cuenta, haz clic en el siguiente botón:</p>
              <div style="text-align: center;">
                <a href="${invitationUrl}" class="button">Aceptar Invitación</a>
              </div>
              <p>Si el botón no funciona, puedes copiar y pegar este enlace en tu navegador:</p>
              <p style="word-break: break-all; background-color: #eee; padding: 10px; border-radius: 4px;">
                ${invitationUrl}
              </p>
              <p><strong>Importante:</strong> Este enlace expira en 72 horas por seguridad.</p>
            </div>
            <div class="footer">
              <p>Si no solicitaste esta invitación, puedes ignorar este email.</p>
            </div>
          </div>
        </body>
      </html>
    `;
  }

  private getInvitationEmailText(nombre: string, invitationUrl: string): string {
    return `
      Hola ${nombre},
      
      Has sido invitado a unirte a nuestra aplicación de gestión de trabajos.
      
      Para aceptar la invitación y crear tu cuenta, visita este enlace:
      ${invitationUrl}
      
      Importante: Este enlace expira en 72 horas por seguridad.
      
      Si no solicitaste esta invitación, puedes ignorar este email.
    `;
  }

  private getWelcomeEmailTemplate(nombre: string, frontendUrl: string): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>¡Bienvenido!</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #4caf50; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background-color: #f9f9f9; }
            .button { display: inline-block; background-color: #4caf50; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin: 20px 0; }
            .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>¡Bienvenido!</h1>
            </div>
            <div class="content">
              <h2>Hola ${nombre},</h2>
              <p>¡Tu cuenta ha sido activada exitosamente!</p>
              <p>Ya puedes acceder a la aplicación y comenzar a trabajar.</p>
              <div style="text-align: center;">
                <a href="${frontendUrl}" class="button">Acceder a la Aplicación</a>
              </div>
              <p>Si tienes alguna pregunta, no dudes en contactarnos.</p>
            </div>
            <div class="footer">
              <p>¡Gracias por unirte a nuestro equipo!</p>
            </div>
          </div>
        </body>
      </html>
    `;
  }

  private getWelcomeEmailText(nombre: string, frontendUrl: string): string {
    return `
      Hola ${nombre},
      
      ¡Tu cuenta ha sido activada exitosamente!
      
      Ya puedes acceder a la aplicación y comenzar a trabajar.
      
      Visita: ${frontendUrl}
      
      Si tienes alguna pregunta, no dudes en contactarnos.
      
      ¡Gracias por unirte a nuestro equipo!
    `;
  }

  async verifyConnection(): Promise<boolean> {
    try {
      console.log('🔍 Verificando conexión con el servicio de email...');
      
      if (!this.transporter) {
        console.log('⚠️  No hay transporter configurado para verificar');
        return false;
      }

      console.log('📡 Realizando verificación de conexión...');
      const isConnected = await this.transporter.verify();
      
      if (isConnected) {
        console.log('✅ Conexión con el servicio de email verificada exitosamente');
        return true;
      } else {
        console.log('❌ La verificación de conexión falló');
        return false;
      }
      
    } catch (error: any) {
      console.error('❌ Email service connection verification failed:');
      console.error('  - Tipo de error:', error?.constructor?.name || 'Unknown');
      console.error('  - Mensaje:', error?.message || 'No message available');
      console.error('  - Código:', error?.code || 'No code available');
      console.error('  - Stack:', error?.stack || 'No stack available');
      
      // Logs específicos para errores comunes
      if (error?.code === 'EAUTH') {
        console.error('🔐 Error de autenticación: Verifica tu API key de SendGrid');
        console.error('💡 Asegúrate de que EMAIL_PROVIDER_API_KEY esté configurado correctamente');
      } else if (error?.code === 'ECONNECTION') {
        console.error('🌐 Error de conexión: Verifica tu conexión a internet');
      } else if (error?.code === 'ETIMEDOUT') {
        console.error('⏰ Timeout: El servidor de email tardó demasiado en responder');
      } else if (error?.code === 'ENOTFOUND') {
        console.error('🔍 Servidor no encontrado: Verifica la configuración del servicio');
      }
      
      return false;
    }
  }
}

// Instancia del servicio de email
export const emailService = new EmailService();

