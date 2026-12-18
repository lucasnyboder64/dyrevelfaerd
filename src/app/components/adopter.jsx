import Image from "next/image";
import styles from '../frivillig/frivillig.module.css'
import { fetchData } from '../lib/fetchData'

export default async function Adopter() {
    const adopterInfo = await fetchData('http://localhost:4000/api/v1/adoptsections/3')

    return (
        <section className={styles.adopter}>
            <div className={styles.left}>
                <h1>{adopterInfo.title}</h1>
                <p>{adopterInfo.content}</p>
            </div>

            {adopterInfo.asset?.url && (
                <div className={styles.image_container}>
                    <Image
                        src={adopterInfo.asset.url}
                        alt={adopterInfo.title}
                        width={adopterInfo.asset.width || 512}
                        height={adopterInfo.asset.height || 360}
                        sizes="(max-width: 700px) 90vw, 512px"
                    />
                </div>
            )}
        </section>
    )
}