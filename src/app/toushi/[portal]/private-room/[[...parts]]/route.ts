import { createPrivateRoomHandlers } from "@/lib/private-club/route-handler";

export const dynamic = "force-dynamic";
const handlers = createPrivateRoomHandlers("private-room");
export const GET = handlers.GET;
export const HEAD = handlers.HEAD;
export const POST = handlers.POST;
