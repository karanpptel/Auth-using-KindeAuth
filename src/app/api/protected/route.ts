import { NextResponse } from "next/server";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export async function GET() {
    const { getUser, isAuthenticated } = getKindeServerSession();
   

    if(!isAuthenticated()) {
        return NextResponse.json({message: "Not authenticated"}, {status: 401});
    }

    const user  = await getUser()

    const data = {message: "Hello User", id: (user as any).id}

    return NextResponse.json(data, {status: 200});

}