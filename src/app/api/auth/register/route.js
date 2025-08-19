import { NextResponse } from "next/server"
import { adminAuth } from "@/app/lib/firebase/admin/config"

export async function POST(req) {
    const request = await req.json()
    const {email, password} = request
    try {
         const userCredential = await adminAuth.createUser({
            email,
            password,
            sendEmailVerification: false,
            disabled:false
        })
        
        adminAuth.setCustomUserClaims(userCredential.uid,{admin: true})
        .then(() =>{
            console.log("Successful")
        })

    } catch (error) {
        console.error(error.message)
        return NextResponse.json(
            {error: error.message},
                {status:500}
            )
    }
    return NextResponse.json({
        message:"success"
    })
}