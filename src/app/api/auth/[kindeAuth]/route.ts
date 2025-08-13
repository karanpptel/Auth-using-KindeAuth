import { handleAuth } from "@kinde-oss/kinde-auth-nextjs/server";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ kindeAuth: string }> }) {
    const { kindeAuth } = await params;
    
    // Only log in development
    if (process.env.NODE_ENV === 'development') {
       // console.log("Kinde Auth Endpoint: ", kindeAuth);
    }

    return handleAuth(req, kindeAuth);
}