import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    reports: [
      {
        id: "rep_98f301",
        prTitle: "PR #402: Add Zip Validation to Checkout",
        status: "CRITICAL_BREAKING",
        breakingCount: 1,
        warningCount: 0,
        safeCount: 3,
        createdAt: new Date().toISOString(),
      },
    ],
  });
}
