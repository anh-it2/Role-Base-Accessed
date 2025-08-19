'use client'
import React from 'react'
import Image from 'next/image'
import styles from '../login.module.css'
const FacebookBtn = () => {
  return (
    <div className={styles['sign-in-btn']}>
        <Image src='/facebook-logo.png' width={35} height={35} alt='facebook'/>
        <div>Sign in with facebook</div>
    </div>
  )
}

export default FacebookBtn