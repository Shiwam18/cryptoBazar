"use client"
import styles from './formsuccess.module.css'
import Image from 'next/image'
import checkImg from '../../public/assets/images/check.png'
import { useRouter } from 'next/navigation'

export default function FormSuccess() {
    const router =  useRouter();
    return(
        <div className='container'>
            <div className="row">
                <div className={`col-12 ${styles.center}` }>
                    <div className='mt-5'><Image className='align-self-center' src={checkImg} alt='formSuccess' width={300} height={0}/></div>
                </div>

                <div className={`mt-5 ${styles.center}`}>
                    <h1>Thank You!</h1>
                </div>

                <div className={`col-12 ${styles.center} ${styles.ptext}`}>
                    
                    <p>We have recorded your response & the form has been submitted successfully! <br />
                    Explore other coins while our admnistrators check and verify your data to list your asset.</p>
                    
                </div>
                <div className={`${styles.center} mb-5`}>
                    <button onClick={()=>router.push('/')}>Home</button>
                </div>
            </div>
        </div>
    )
}