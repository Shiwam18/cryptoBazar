import styles from './news.module.css'
export default function News(){
    return (
        <div className="container">
            <div className={`${styles.newsHeaders} row`}>
                <div className={`col-6`}>
                    <h1>News</h1>
                    <p>Insights into the biggest events shaping the crypto industry.</p>
                </div>
                <div className={`col-6 ${styles.filter}`}>
                    <select>
                        <option value="ELPX">ELPX</option>
                        <option value="BTC">Bitcoin</option>
                    </select>
                </div>
            </div>
        </div>
    )
}