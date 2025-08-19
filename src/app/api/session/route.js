
import { adminAuth } from "@/app/lib/firebase/admin/config"
import { cookies } from "next/headers"
import {  NextResponse } from "next/server"

export async function POST(req) {   
    const authTokenHeader = req.headers.get('Authorization')

    if(!authTokenHeader){
        return NextResponse.json(
            {message:`Can't receive idToken`},
            {status:401}
        )
    }

    try {
        const idToken = authTokenHeader.split(' ')[1]

        const decodedIdToken = adminAuth.verifyIdToken(idToken)
        console.log(decodedIdToken)

        const expiresIn = 7 * 24 * 60 * 60 * 1000
        const sessionCookies = await adminAuth.createSessionCookie(idToken,{expiresIn})
    
        const res = NextResponse.json({message:"success"})
    
        res.cookies.set({
            name:'session',
            value: sessionCookies,
            httpOnly:true,
            sameSite:'strict',
            secure:true,
            path:'/'
        })
        return res
    } catch (error) {
        return NextResponse.json(
            {message:'Invalid idToken'},
            {status: 401}
        )
    }

}