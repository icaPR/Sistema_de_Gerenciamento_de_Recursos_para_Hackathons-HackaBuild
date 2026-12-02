import { Resend } from "resend";
import { config } from "../config";

const resend = new Resend(config.resendApiKey || "missing-api-key");

function createEmailLayout({
  title,
  preheader,
  contentHtml,
}: {
  title: string;
  preheader: string;
  contentHtml: string;
}): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      background-color: #0b071a;
      color: #f1f5f9;
      -webkit-font-smoothing: antialiased;
    }
    .wrapper {
      width: 100%;
      background-color: #0b071a;
      padding: 40px 15px;
    }
    .container {
      max-width: 560px;
      margin: 0 auto;
      background: #130d29;
      border: 1px solid rgba(138, 43, 226, 0.25);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
    }
    .header {
      padding: 36px 30px 24px;
      text-align: center;
      background: linear-gradient(180deg, rgba(138, 43, 226, 0.15) 0%, rgba(19, 13, 41, 0) 100%);
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    .brand-title {
      font-size: 26px;
      font-weight: 800;
      letter-spacing: -0.5px;
      margin: 0;
      color: #ffffff;
    }
    .brand-gradient {
      background: linear-gradient(135deg, #8a2be2 0%, #4f46e5 50%, #06b6d4 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .content {
      padding: 32px 30px;
      line-height: 1.6;
      color: #cbd5e1;
      font-size: 15px;
    }
    .content h2 {
      color: #ffffff;
      font-size: 20px;
      margin-top: 0;
      margin-bottom: 16px;
    }
    .btn-container {
      text-align: center;
      margin: 32px 0;
    }
    .btn {
      display: inline-block;
      background: linear-gradient(135deg, #8a2be2 0%, #4f46e5 100%);
      color: #ffffff !important;
      text-decoration: none;
      padding: 14px 32px;
      border-radius: 10px;
      font-weight: 700;
      font-size: 15px;
      box-shadow: 0 8px 20px rgba(79, 70, 229, 0.35);
    }
    .btn:hover {
      opacity: 0.95;
    }
    .alt-link {
      margin-top: 24px;
      padding: 14px;
      background: rgba(255, 255, 255, 0.04);
      border-radius: 8px;
      word-break: break-all;
      font-size: 13px;
      color: #94a3b8;
    }
    .alt-link a {
      color: #a78bfa;
      text-decoration: none;
    }
    .footer {
      padding: 24px 30px;
      background: #0d091e;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      text-align: center;
      font-size: 12px;
      color: #64748b;
    }
  </style>
</head>
<body>
  <div style="display: none; max-height: 0px; overflow: hidden;">${preheader}</div>
  <div class="wrapper">
    <div class="container">
      <div class="header">
        <h1 class="brand-title">Hacka<span class="brand-gradient">Build</span></h1>
      </div>
      <div class="content">
        ${contentHtml}
      </div>
      <div class="footer">
        <p style="margin: 0 0 6px 0;">Este é um e-mail automático enviado pela plataforma HackaBuild.</p>
        <p style="margin: 0;">Se você não realizou esta solicitação, pode desconsiderar com segurança.</p>
      </div>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Envia o e-mail de validação / ativação de conta
 */
export const sendVerificationEmail = async (
  to: string,
  name: string,
  token: string,
) => {
  const verificationUrl = `${config.frontendUrl}/verify-email?token=${token}`;

  const contentHtml = `
    <h2>Olá, ${name}! 👋</h2>
    <p>Obrigado por se cadastrar na plataforma <strong>HackaBuild</strong>. Para garantir a segurança de sua conta e começar a gerenciar seus projetos, confirme seu endereço de e-mail.</p>
    
    <div class="btn-container">
      <a href="${verificationUrl}" class="btn" target="_blank">Confirmar meu E-mail</a>
    </div>

    <p style="font-size: 13px; color: #94a3b8;">
      ⏳ <em>Este link é válido por 24 horas.</em>
    </p>

    <div class="alt-link">
      Caso o botão não funcione, copie e cole o link abaixo em seu navegador:<br/>
      <a href="${verificationUrl}" target="_blank">${verificationUrl}</a>
    </div>
  `;

  const html = createEmailLayout({
    title: "Confirme seu e-mail - HackaBuild",
    preheader: "Confirme seu e-mail para ativar sua conta no HackaBuild.",
    contentHtml,
  });

  try {
    const response = await resend.emails.send({
      from: config.emailFrom,
      to,
      subject: "Validação de E-mail - HackaBuild",
      html,
    });

    if (response.error) {
      console.error("❌ Erro ao enviar e-mail via Resend:", response.error);
      throw new Error(`Falha no envio de e-mail: ${response.error.message}`);
    }

    console.log(
      `✅ E-mail de verificação enviado com sucesso para ${to}. ID: ${response.data?.id}`,
    );
    return response.data;
  } catch (error: any) {
    console.error("❌ Exceção ao enviar e-mail de verificação:", error);
    throw error;
  }
};

/**
 * Envia o e-mail de recuperação de senha ("Esqueceu a senha")
 */
export const sendPasswordResetEmail = async (
  to: string,
  name: string,
  token: string,
) => {
  const resetUrl = `${config.frontendUrl}/reset-password?token=${token}`;

  const contentHtml = `
    <h2>Olá, ${name}!</h2>
    <p>Recebemos uma solicitação para redefinir a senha da sua conta na plataforma <strong>HackaBuild</strong>.</p>
    
    <p>Clique no botão abaixo para escolher uma nova senha:</p>

    <div class="btn-container">
      <a href="${resetUrl}" class="btn" target="_blank">Redefinir Minha Senha</a>
    </div>

    <p style="font-size: 13px; color: #94a3b8;">
      ⏳ <em>Este link é válido por 1 hora por motivos de segurança.</em>
    </p>

    <div class="alt-link">
      Caso o botão não funcione, copie e cole o link abaixo em seu navegador:<br/>
      <a href="${resetUrl}" target="_blank">${resetUrl}</a>
    </div>

    <p style="font-size: 13px; color: #94a3b8; margin-top: 24px;">
      Se você não solicitou a redefinição de sua senha, ignore este e-mail. Sua conta permanece totalmente segura.
    </p>
  `;

  const html = createEmailLayout({
    title: "Recuperação de Senha - HackaBuild",
    preheader: "Instruções para redefinir a senha da sua conta no HackaBuild.",
    contentHtml,
  });

  try {
    const response = await resend.emails.send({
      from: config.emailFrom,
      to,
      subject: "Recuperação de Senha - HackaBuild",
      html,
    });

    if (response.error) {
      console.error("❌ Erro ao enviar e-mail via Resend:", response.error);
      throw new Error(`Falha no envio de e-mail: ${response.error.message}`);
    }

    console.log(
      `✅ E-mail de recuperação enviado com sucesso para ${to}. ID: ${response.data?.id}`,
    );
    return response.data;
  } catch (error: any) {
    console.error(
      "❌ Exceção ao enviar e-mail de recuperação de senha:",
      error,
    );
    throw error;
  }
};
