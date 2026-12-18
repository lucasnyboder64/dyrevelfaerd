import Image from 'next/image';
import styles from '../adopter/adopter.module.css'
import { fetchData } from '../lib/fetchData'
import CatImage from './CatImage';
import Link from 'next/link';

export default async function CatCards() {

    const cardInfo = await fetchData('http://localhost:4000/api/v1/animals')
    console.log("cardinfo", cardInfo);

    return (
        <section className={styles.cards}>
            {cardInfo.map((card) => (

                <div key={card.id} className={styles.catcard}>
                    <Link
                        href={`/adopter/${card.id}`}
                        key={card.id}
                        className={styles.catcard}
                    >
                        {/* <CatImage src={card.asset.url} name={card.name} /> */}
                        <CatImage animal={card} />
                    </Link>

                    <div>
                        <h1>{card.name}</h1>
                        <p>{card.description}</p>
                        <p>Været på internat i 12 dage.</p>
                    </div>
                </div>
            )
            )}
        </section>
    )
}