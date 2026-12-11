import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { withDb } from "@/lib/dbErrors";

// Single project fetch karo (Edit page ke liye)
export const GET = withDb(async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const project = await prisma.project.findUnique({
    where: { id: Number(id) },
  });

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  return NextResponse.json(project);
});

// Project update karo (Edit submit ke liye)
export const PUT = withDb(async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();

  const { projectName, projectLink, imagePath, basename, category, status } = body;

  const updated = await prisma.project.update({
    where: { id: Number(id) },
    data: { projectName, projectLink, imagePath, basename, category, status },
  });

  return NextResponse.json(updated);
});

// Project delete karo
export const DELETE = withDb(async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await prisma.project.delete({ where: { id: Number(id) } });

  return NextResponse.json({ success: true });
});
