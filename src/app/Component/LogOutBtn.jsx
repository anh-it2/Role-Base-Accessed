'use client'
import { useRouter } from 'next/navigation'
import React from 'react'

const LogOutBtn = () => {

    const router = useRouter()

     const handleClick = async() =>{
        const res = await fetch('/api/auth/logout',{
            method: 'POST',
            headers:{
                "Content-Type":"application/json"
            }
        })
        if(res.ok){
            router.push('/')
        }
    }

return (<div>
        <button onClick={handleClick}>Log Out</button>
    </div>)
}

export default LogOutBtn