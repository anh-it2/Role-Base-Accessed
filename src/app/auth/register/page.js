import { cookies } from 'next/headers'
import Register from './Component/Register'
import { redirect } from 'next/navigation'

export default async function RegisterHome(){

    const cookieStore = await cookies()
    const jwtToken = cookieStore.get('jwtToken')
    if(jwtToken){
        redirect('/dashboard')
    }

    return (
        <Register />
    )
}