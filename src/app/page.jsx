import Image from "next/image";
import styles from './home.module.css'
import AnimalEmergency from "./components/animal_emergency";
import Nyhedsbrev from "./components/nyhedsbrev";
import { fetchData } from "./lib/fetchData";

export default async function Home() {
    const abouts = await fetchData('http://localhost:4000/api/v1/abouts');
    const heroInfo = await fetchData('http://localhost:4000/api/v1/adoptsections/1')

    return (
        <>
            <section className={styles.hero}>
                <div className="frame">
                    <h1 className={styles.title}>

                        {heroInfo.title}

                    </h1>
                    <p className={styles.subheading}>{heroInfo.content}</p>
                </div>

                <div className={styles.hero_image_container}>
                    <Image
                        className={styles.cat}
                        src="/content/header/kittens.jpg"
                        width={632}
                        height={480}
                        alt="Picture of the author"
                    />

                </div>
            </section>

            <section className={styles.cards}>
                <div className={styles.card}>
                    <h2>{abouts[0].title}</h2>
                    <p>{abouts[0].content}</p>
                </div>

                <div className={styles.card}>
                    <h2>{abouts[1].title}</h2>
                    <p>{abouts[1].content}</p>
                </div>

                <div className={styles.card}>
                    <h2>{abouts[2].title}</h2>
                    <p>{abouts[2].content}</p>
                </div>


            </section>

            <Nyhedsbrev />
            <AnimalEmergency />
        </>
    )
}