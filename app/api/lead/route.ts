import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, whatsapp, ...utms } = body;

    // Validação básica
    if (!name || !email) {
      return NextResponse.json(
        { error: "Nome e e-mail são obrigatórios" },
        { status: 400 }
      );
    }

    // Log do lead (em produção, aqui seria salvo em banco ou enviado para Brevo/MailerLite)
    console.log("📧 Novo lead recebido:", {
      name,
      email,
      whatsapp: whatsapp || "não informado",
      utms,
      timestamp: new Date().toISOString(),
    });

    // Aqui você pode adicionar integração com:
    // - Brevo (ex-Sendinblue)
    // - MailerLite
    // - Google Sheets via API
    // - Banco de dados

    return NextResponse.json(
      {
        success: true,
        message: "Lead registrado com sucesso",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erro ao processar lead:", error);
    return NextResponse.json(
      { error: "Erro ao processar solicitação" },
      { status: 500 }
    );
  }
}
