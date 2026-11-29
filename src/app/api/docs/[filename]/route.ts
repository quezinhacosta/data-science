import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const ALLOWED_PDFS = new Set([
  'Manual Completo_ Modelos Lineares em Ciência de Dados.pdf',
  'Manual Completo_ Modelos Não-Lineares em Ciência de Dados.pdf',
  'Gilbert_Strang_Linear_Algebra_and_Its_Applicatio_230928_225121.pdf',
  'Probalidade-e-Estatistica-para-Engenharia-e-Ciencias-Devore.pdf',
  'Data Science do zero Primeiras regras com o Python (Joel Grus).pdf',
]);

export async function GET(
  request: NextRequest,
  context: { params: { filename: string } }
) {
  const decodedName = decodeURIComponent(context.params.filename);
  if (!ALLOWED_PDFS.has(decodedName)) {
    return NextResponse.json({ error: 'Documento não encontrado.' }, { status: 404 });
  }

  const filePath = path.join(process.cwd(), 'docs', decodedName);
  try {
    const buffer = await readFile(filePath);
    const isDownload = request.nextUrl.searchParams.get('download') === '1';
    const disposition = isDownload ? 'attachment' : 'inline';
    const encoded = encodeURIComponent(decodedName);

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `${disposition}; filename*=UTF-8''${encoded}`,
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Falha ao ler o arquivo PDF.' }, { status: 500 });
  }
}
