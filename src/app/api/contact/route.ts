import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import * as z from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  enterprise: z.string().trim().min(1).max(150),
  mail: z.string().trim().email().max(255),
  projectType: z.enum([
    "landing page",
    "design",
    "manutenção",
    "website",
    "outros",
  ]),
  description: z.string().trim().min(1).max(3000),
});

const port = Number(process.env.SMTP_PORT || 587);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.hostinger.com",
  port,
  secure: port === 465, // true para 465 (SSL), false para 587 (STARTTLS)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Dados inválidos no formulário." },
        { status: 400 },
      );
    }

    const { name, enterprise, mail, projectType, description } = parsed.data;
    const sender = process.env.SMTP_USER;

    if (!sender || !process.env.SMTP_PASS) {
      console.error("Variáveis SMTP_USER ou SMTP_PASS não configuradas.");
      return NextResponse.json(
        { error: "Configuração de e-mail indisponível no servidor." },
        { status: 500 },
      );
    }

    await transporter.sendMail({
      from: `"Site i9 Websites" <${sender}>`,
      to: process.env.CONTACT_EMAIL || sender,
      replyTo: mail, // ao clicar em "Responder", vai direto para o cliente
      subject: `Novo contato: ${projectType} — ${enterprise}`,
      text: [
        `Nome: ${name}`,
        `Empresa: ${enterprise}`,
        `E-mail: ${mail}`,
        `Tipo de projeto: ${projectType}`,
        "",
        "Ideia / Descrição:",
        description,
      ].join("\n"),
    });

    return NextResponse.json({ message: "E-mail enviado com sucesso!" });
  } catch (err) {
    console.error("Erro ao enviar e-mail pela Hostinger:", err);
    return NextResponse.json(
      { error: "Não foi possível enviar o e-mail agora." },
      { status: 500 },
    );
  }
}