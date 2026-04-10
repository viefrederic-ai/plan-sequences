import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { slugify } from '@/lib/slugify';

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id');
  if (id) {
    const post = await prisma.blogPost.findUnique({ where: { id: Number(id) }, include: { tags: true } });
    if (!post) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(post);
  }
  const posts = await prisma.blogPost.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const post = await prisma.blogPost.create({
    data: {
      slug: slugify(body.titre),
      titre: body.titre,
      description: body.description,
      contenu: body.contenu || '',
      ogImage: body.ogImage || null,
      published: Boolean(body.published),
    },
  });
  return NextResponse.json(post, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get('id'));
  const body = await req.json();
  const post = await prisma.blogPost.update({
    where: { id },
    data: {
      titre: body.titre,
      slug: slugify(body.titre),
      description: body.description,
      contenu: body.contenu || '',
      ogImage: body.ogImage || null,
      published: Boolean(body.published),
    },
  });
  return NextResponse.json(post);
}

export async function DELETE(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get('id'));
  await prisma.blogPost.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
