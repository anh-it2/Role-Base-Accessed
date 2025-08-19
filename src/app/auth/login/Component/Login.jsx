'use client'
import React, { useState } from 'react'
import Loading from './Loading'
import styles from '../login.module.css'
import Link from 'next/link'
import GoogleBtn from './GoogleBtn'
import FacebookBtn from './FacebookBtn'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '@/app/lib/firebase/config'
import { useRouter } from 'next/navigation'
const Login = () => {

    const [form, setForm] = useState({
        email:'',
        password:''
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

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

        try {
            const userCredential = await signInWithEmailAndPassword(auth,form.email, form.password) 
            const user = userCredential.user
            const idToken = await user.getIdToken()
            console.log(user)
            const res = await fetch('/api/session',{
                 method: 'POST',
                headers:{
                'Authorization': `Bearer ${idToken}`
            }
            })
            if(res.ok){
                const decodedToken = await auth.currentUser.getIdTokenResult()
                if(decodedToken.claims.admin){
                    router.push('/admin')
                }else{
                    router.push('/dashboard')
                }
            }

            setForm({
                email:'',
                password:''
            })

            setLoading(false)  
        } catch (error) {
            setError(error.message)
            setLoading(false)
        }

    }

  return (
    <div className={styles.login}>
        <div className={styles['login-form']}>
            <h2>Login</h2>
            <form onSubmit={(e) => submitForm(e)}>
                <div className={styles.input}> 
                    <label htmlFor="user">Email</label> <br />
                    <input className={styles.inputField} type='text' placeholder='Email' name='email' value={form.email} onChange={(e) => handleChangeValue(e)} id='user'/>
                </div>
                <div className={styles.input}>
                    <label htmlFor="pass">Pass word</label> <br />
                    <input className={styles.inputField} type='password' placeholder='Pass Word' name='password' value={form.password} onChange={(e) => handleChangeValue(e)} id='pass'/>
                </div>
                <button type='submit' disabled={form.email === '' || form.password ===''} className={styles.button}>{loading? <Loading /> : "Login"}</button>
            </form>
            <div className={styles.link}>
                <Link href="/auth/register" className={styles.register}>Register</Link>
            </div>
            <div className={styles.btn}>
                <GoogleBtn />
                <FacebookBtn />
            </div>
            <div className={styles.error}>{error}</div>
        </div>
    </div>
  )
}

export default Login