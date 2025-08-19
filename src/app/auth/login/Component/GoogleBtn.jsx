'use client'
import React from 'react'
import Image from 'next/image'
import styles from '../login.module.css'
const GoogleBtn = () => {
  return (
    <div className={styles['sign-in-btn']}>
        <Image src='/google-logo.png' width={35} height={35} alt='google' />
        <div>Sign in with google</div>
    </div>
  )
}

export default GoogleBtn