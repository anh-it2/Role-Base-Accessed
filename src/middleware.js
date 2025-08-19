import { NextResponse } from "next/server"


export default async function middleware(req){
    const cookieSession = req.cookies.get('session')?.value;
    console.log(cookieSession)
    if(!cookieSession){
        return NextResponse.redirect(new URL('/', req.url))
    }

   return NextResponse.next()
}

export const config = {
    matcher:[
        '/dashboard',
        '/admin'
    ]
}