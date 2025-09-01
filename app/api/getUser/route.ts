import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET() {
    const session = await getServerSession(authOptions)
    console.log(session,"this is session in getUser")

    if(!session){
        // console.log("not authorized")
        return NextResponse.json({error:"Not authorized"},{status:400})
        
    }
    // console.log(session,"prini the session")
    return NextResponse.json({ success:session },{status:200})
}