import Adopter from "../components/adopter";
import AnimalEmergency from "../components/animal_emergency";
import CatCards from "../components/catcard";
import Nyhedsbrev from "../components/nyhedsbrev";
import styles from './adopter.module.css';

export default async function AdopterPage() {
    return (
        <>
            <Adopter />
            <h1 className={styles.title}>Dyr hos os</h1>
            <CatCards />
            <Nyhedsbrev />
            <AnimalEmergency />
        </>
    )
}