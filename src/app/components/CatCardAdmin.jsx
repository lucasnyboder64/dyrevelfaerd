import Image from "next/image";
import CatImage from "./CatImage";
import styles from '../admin/admin.module.css';

export default function CatCardAdmin({ animal }) {
    console.log(animal, "ANIMAL");

    function removeAnimal() {

    }

    return (
        <div className={styles.card}>
            {animal.asset && <img src={animal.asset.url} alt={animal.name} className={styles.cardImage} />}
            <h2 className={styles.catname}>{animal.name}</h2>

            <div className={styles.buttons}>
                <button className={styles.rediger}>Redigér</button>
                <button className={styles.slet}>Slet</button>
            </div>
        </div>
    )
}