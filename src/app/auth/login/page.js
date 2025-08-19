import { cookies } from "next/headers";
import Login from "./Component/Login";
import { redirect } from "next/navigation";

export default async function LoginHome(){
    const cookiesStore = await cookies()
    const jwtToken =  cookiesStore.get('jwtToken')
    if(jwtToken){
        redirect('/dashboard')
    }
    return (
        <Login />
    )
}