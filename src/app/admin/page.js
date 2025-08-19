import { cookies } from "next/headers";
import LogOutBtn from "../Component/LogOutBtn";
import { adminAuth } from "../lib/firebase/admin/config";
import { redirect } from "next/navigation";

export default async function AdminHome(){

    const cookiesStore = await cookies()
    const cookieSession = cookiesStore.get('session')?.value
    
    const payload = await adminAuth.verifySessionCookie(cookieSession)
    console.log(payload)

    if(payload.admin !== true){
        redirect('/dashboard')
    }

    return (
        <div>
            AdminHome
            <LogOutBtn />
        </div>
    )
}