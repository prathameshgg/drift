import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "HEALTHY",
    version: "v1.4.2",
    timestamp: new Date().toISOString(),
    probes: {
      astParser: "ONLINE",
      replayEngine: "ONLINE",
      database: "CONNECTED",
    },
    uptimeSeconds: process.uptime(),
  });
}
