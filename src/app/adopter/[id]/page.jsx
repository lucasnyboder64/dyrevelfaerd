import { fetchData } from '../../lib/fetchData'
import styles from './id.module.css';
import Image from "next/image";

export default async function CatDetail({ params }) {
    const { id } = await params;

    const card = await fetchData(
        `http://localhost:4000/api/v1/animals/${id}`
    );

    return (
        <section className={styles.aboutCat}>
            <Image
                src={card.asset.url}
                width={500}
                height={252}
                alt={card.name}
                className={styles.catImage}
            />

            <div className={styles.catText}>
                <h1 className={styles.catName}>{card.name}</h1>
                <p className={styles.catDescription}>{card.description}</p>
            </div>
        </section>
    );
}