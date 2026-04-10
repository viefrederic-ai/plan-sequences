import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { slugify } from '@/lib/slugify';

export async function GET() {
  const tags = await prisma.tag.findMany({ orderBy: { nom: 'asc' } });
  return NextResponse.json(tags);
}

export async function POST(req: NextRequest) {
  const { nom } = await req.json();
  const tag = await prisma.tag.create({ data: { nom, slug: slugify(nom) } });
  return NextResponse.json(tag, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get('id'));
  await prisma.tag.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
