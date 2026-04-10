import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { slugify } from '@/lib/slugify';

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id');
  if (id) {
    const film = await prisma.film.findUnique({ where: { id: Number(id) }, include: { tags: true } });
    if (!film) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(film);
  }
  const films = await prisma.film.findMany({ orderBy: { createdAt: 'desc' }, include: { tags: true } });
  return NextResponse.json(films);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const slug = slugify(body.titre);
  const film = await prisma.film.create({
    data: {
      slug,
      titre: body.titre,
      titreOriginal: body.titreOriginal || null,
      realisateur: body.realisateur,
      annee: Number(body.annee),
      pays: body.pays,
      duree_secondes: Number(body.duree_secondes),
      descriptionCourte: body.descriptionCourte,
      descriptionLongue: body.descriptionLongue || '',
      youtubeId: body.youtubeId || null,
      ogImage: body.ogImage || null,
      tags: body.tagIds?.length ? { connect: body.tagIds.map((id: number) => ({ id })) } : undefined,
    },
  });
  return NextResponse.json(film, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get('id'));
  const body = await req.json();
  const film = await prisma.film.update({
    where: { id },
    data: {
      titre: body.titre,
      slug: slugify(body.titre),
      titreOriginal: body.titreOriginal || null,
      realisateur: body.realisateur,
      annee: Number(body.annee),
      pays: body.pays,
      duree_secondes: Number(body.duree_secondes),
      descriptionCourte: body.descriptionCourte,
      descriptionLongue: body.descriptionLongue || '',
      youtubeId: body.youtubeId || null,
      ogImage: body.ogImage || null,
    },
  });
  return NextResponse.json(film);
}

export async function DELETE(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get('id'));
  await prisma.film.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
