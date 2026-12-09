import Image from "next/image"
import AnimalEmergency from "../components/animal_emergency"
import styles from './frivillig.module.css'
import { fetchData } from "../lib/fetchData"
import Nyhedsbrev from "../components/nyhedsbrev"
import Adopter from "../components/adopter"

export default async function Frivillig() {

    const cardInfo = await fetchData('http://localhost:4000/api/v1/volunteers/')

    return (
        <>
            <AnimalEmergency />
            <h1 className={styles.frivillig_text}>Bliv frivillig</h1>
            <section className={styles.cards}>
                {cardInfo.map((card) => (
                    <div className={styles.card} key={card.id}>
                        <Image
                            className={styles.cat}
                            src={card.asset.url}
                            width={card.asset.width || 632}
                            height={card.asset.height || 480}
                            alt={card.title}
                            sizes="(max-width: 700px) 100vw, 381px"
                        />

                        <div className={styles.text_container}>
                            <h2>{card.title.toUpperCase()}</h2>
                            <p>{card.content}</p>
                        </div>

                        {card.extra && <div className={styles.extra}>
                            <div>
                                <p>OBS: Vi har været så heldige at få rigtig mange ansøgninger og har derfor lukket midlertidigt for nye...</p>
                            </div>
                        </div>}
                    </div>
                ))}
            </section>

            <Nyhedsbrev />
            <Adopter />

        </>
    )
}