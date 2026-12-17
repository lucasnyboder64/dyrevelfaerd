import Image from "next/image";
import CatImage from "./CatImage";
import styles from '../admin/admin.module.css';

export default function CatCardAdmin({ src, name }) {
    return (
        <div className={styles.card}>
            <img src={src} name={name} alt="" className={styles.cardImage} />
            <h2 className={styles.catname}>{name}</h2>

            <div className={styles.buttons}>
                <button className={styles.rediger}>Redigér</button>
                <button className={styles.slet}>Slet</button>
            </div>
        </div>
    )
}