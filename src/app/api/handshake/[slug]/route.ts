
import { NextRequest, NextResponse } from 'next/server';

export async function GET(_: NextRequest, { params }: { params: { slug: string } }) {
  // TODO: ping plugin/extension locale si dispo; ici on mocke
  const ok = ['vscode', 'premiere'].includes(params.slug); // simulé
  const body = JSON.stringify({ ok, version: '0.1.0' });
  return new Response(body, { status: ok ? 200 : 404 });
}
