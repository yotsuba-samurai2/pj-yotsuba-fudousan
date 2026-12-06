import { NextRequest } from "next/server";
import { createPrivateRoomHandlers } from "@/lib/private-club/route-handler";

export const dynamic = "force-dynamic";
const handlers=createPrivateRoomHandlers("annex",true);
const context=()=>({params:Promise.resolve({parts:[]})});
export function GET(req:NextRequest){return handlers.GET(req,context());}
export function HEAD(req:NextRequest){return handlers.HEAD(req,context());}
