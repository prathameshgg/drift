import { NextResponse } from "next/server";
import { registerSchema } from "@/lib/validations/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = registerSchema.parse(body);

    // Mock successful user registration response
    return NextResponse.json(
      {
        message: "User registered successfully",
        user: {
          id: "usr_" + Math.random().toString(36).substring(2, 9),
          name: validatedData.name,
          email: validatedData.email,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid input" }, { status: 400 });
  }
}
