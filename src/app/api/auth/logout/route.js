import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request) {
    (await cookies()).delete('jwtToken')
    return NextResponse.json({message:'success'})
}