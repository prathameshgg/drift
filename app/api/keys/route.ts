import { NextResponse } from "next/server";
import { apiKeySchema } from "@/lib/validations/project";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validated = apiKeySchema.parse(body);

    const generatedKey = "drift_live_" + Math.random().toString(36).substring(2, 18);

    return NextResponse.json({
      key: {
        id: "key_" + Math.random().toString(36).substring(2, 9),
        name: validated.name,
        key: generatedKey,
        createdAt: new Date().toISOString(),
      },
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid input" }, { status: 400 });
  }
}
