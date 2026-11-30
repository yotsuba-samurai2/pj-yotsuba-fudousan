import { INVESTOR_ROBOTS } from "@/lib/investor-path";
import { NextResponse } from "next/server";

// Individual document delivery has been retired. Source files remain private.
export async function GET() {
  return new NextResponse(null,{status:404,headers:{"X-Robots-Tag":INVESTOR_ROBOTS,"Cache-Control":"private, no-store"}});
}
