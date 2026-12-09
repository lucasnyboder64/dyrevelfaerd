"use client"

import styles from '../home.module.css'

export default function Nyhedsbrev() {

    function tilmeld(e) {
        e.preventDefault();
    }

    return (
        <section className={styles.nyhedsbrev}>
            <div className={styles.tilmeld_nyhedsbrev}>
                <h2>Tilmeld dig vores nyhedsbrev</h2>
                <p>Få inspiration og nyheder om dyrevelfærd</p>
                <p>og vores arbejde, direkte i din indbakke.</p>
            </div>

            <form className={styles.signup}>
                <input type="text" className={styles.input} placeholder="Navn"></input>
                <input type="mail" placeholder="Email" className={styles.input}></input>
                <button type="submit" className={styles.tilmeld_knap} onClick={(e) => tilmeld(e)}>Tilmeld</button>
            </form>
        </section>
    )
}