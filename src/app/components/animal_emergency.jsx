import Image from "next/image";
import { fetchData } from "../lib/fetchData";

export default async function AnimalEmergency() {

    const dyrInoed = await fetchData('http://localhost:4000/api/v1/adoptsections/2')

    return (
        <section className="animal_emergency">
            <div className="animal_emergency_text">
                <h1>{dyrInoed.title}</h1>
                <p>{dyrInoed.content}</p>
            </div>

            <div className="pindsvin_image_container">
                <Image
                    className="pindsvin"
                    src="/content/help/save.jpg"
                    width={512}
                    height={320}
                    alt="Picture of the author"
                />
            </div>
        </section>
    )
}