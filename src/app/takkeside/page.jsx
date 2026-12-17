import styles from './takkeside.module.css'

export default async function Takkeside({ searchParams }) {
    const { name } = await searchParams
    return <h1 className={styles.tilmeldningstext}> Tak for tilmelding {name}</h1 >
}