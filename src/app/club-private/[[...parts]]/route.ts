import {NextRequest,NextResponse} from "next/server";
import {investorMaterialsPath} from "@/lib/investor-path";
import {language} from "@/lib/private-club/policy";
import {login,denied} from "@/lib/private-club/view";
export const dynamic="force-dynamic";
type Context={params:Promise<{parts?:string[]}>};
export async function GET(req:NextRequest,context:Context){
 const l=language(req.nextUrl.searchParams.get("lang"));
 return (await context.params).parts?.length?denied(l):login(l,investorMaterialsPath()??undefined);
}
export async function HEAD(req:NextRequest,ctx:Context){const r=await GET(req,ctx);return new NextResponse(null,{status:r.status,headers:r.headers});}
export function POST(){return denied("ja");}
