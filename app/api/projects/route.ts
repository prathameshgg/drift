import { NextResponse } from "next/server";
import { createProjectSchema } from "@/lib/validations/project";

const mockProjectsStore = [
  { id: "1", name: "Payments Core Microservice", environment: "Production", specVersion: "v1.2.0" },
  { id: "2", name: "Orders & Checkout Service", environment: "Staging", specVersion: "v1.3.0-rc1" },
];

export async function GET() {
  return NextResponse.json({ projects: mockProjectsStore });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validated = createProjectSchema.parse(body);

    const newProject = {
      id: "prj_" + Math.random().toString(36).substring(2, 9),
      name: validated.name,
      environment: validated.environment,
      specVersion: validated.specVersion,
    };

    mockProjectsStore.push(newProject);

    return NextResponse.json({ project: newProject }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid input" }, { status: 400 });
  }
}
