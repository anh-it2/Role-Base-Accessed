'use client'
import React, { useState } from 'react'
import Loading from './Loading'
import styles from '../register.module.css'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
const Login = () => {

    const [form, setForm] = useState({
        email:'',
        password:'',
        cfPassword:''
    })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const router = useRouter()
    const [show, setShow] = useState(false)
    const roles = ['admin', 'user']
    const [role, setRole] = useState('')

    const handleClick = () =>{
        setShow((prev) => !prev)
    }

    const handleChangeValue = (e) =>{
        setForm((prev) => (
            {
                ...prev,
                [e.target.name]: e.target.value
            }
        ))
    }

    const submitForm = async (e) =>{
        e.preventDefault()
        setLoading(true)

        const res = await fetch('/api/auth/register',{
            method: 'POST',
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(form)
        })
        const data = await res.json()
        if(!res.ok){
            setError(data.error)
            setLoading(false)
        }else{
            setError('')
            setLoading(false)
            router.replace('/auth/login')
        }

        setForm({
            email:'',
            password:'',
            cfPassword:''
        })

        setLoading(false)

    }

  return (
    <div className={styles.register}>
        <div className={styles['register-form']}>
            <h2>Register</h2>
            <form onSubmit={(e) => submitForm(e)}>
                <div className={styles.input}> 
                    <label htmlFor="user">Email</label> <br />
                    <input className={styles.inputField} type='text' placeholder='Email' name='email' value={form.email} onChange={(e) => handleChangeValue(e)} id='user'/>
                </div>
                <div className={styles.input}>
                    <label htmlFor="pass">Pass word</label> <br />
                    <input className={styles.inputField} type='password' placeholder='Pass Word' name='password' value={form.password} onChange={(e) => handleChangeValue(e)} id='pass'/>
                </div>
                <div className={styles.input}>
                    <label htmlFor="cfPass">Confirm Pass word</label> <br />
                    <input className={styles.inputField} type='password' placeholder='Confirm Pass Word' name='cfPassword' value={form.cfPassword} onChange={(e) => handleChangeValue(e)} id='cfPass'/>
                </div>
                <button type='submit' disabled={form.email === '' || form.password ==='' || form.cfPassword === '' || form.password !== form.cfPassword} className={styles.button}>{loading? <Loading /> : "Register"}</button>
            </form>
            <div className={styles.link}>
                <Link href="/auth/login" className={styles.login}>Sign In</Link>
            </div>
            
            <div className={styles.error}>{error}</div>
        </div>
    </div>
  )
}

export default Login