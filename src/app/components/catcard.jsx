import styles from '../adopter/adopter.module.css'
import { fetchData } from '../lib/fetchData'

export default async function CatCards() {

    const cardInfo = await fetchData('http://localhost:4000/api/v1/animals')
    console.log("cardinfo", cardInfo);

    return (
        <section className={styles.cards}>
            {cardInfo.map((card) => (
                <div key={card.id} className={styles.catcard}>
                    <img src={card.asset.url} />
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