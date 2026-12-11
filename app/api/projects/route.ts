import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getAllProjectsForApi } from "@/lib/data";

export async function GET() {
  const { data, source } = await getAllProjectsForApi();
  return NextResponse.json(data, { headers: { "x-content-source": source } });
}

export async function POST(req: Request) {
  const body = await req.json();
  const { projectName, projectLink, imagePath, basename, category, status } = body;

  const project = await prisma.project.create({
    data: { projectName, projectLink, imagePath, basename, category, status },
  });

  return NextResponse.json(project);
}