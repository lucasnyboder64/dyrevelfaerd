"use server"

import { getAccessToken } from "../lib/auth/accessToken"
import Auth from "../lib/auth"
import { requirePageUser } from "../lib/auth/permissions";
import styles from './admin.module.css';
import CatCardAdmin from "../components/CatCardAdmin";
import CatImage from "../components/CatImage";
import { fetchData } from '../lib/fetchData'
import { TilfoejDyrAction } from "../components/actions/tilfoejDyrAction.js";
import { log } from "node:console";

export default async function AdminPage() {
    await requirePageUser()

    const cardInfo = await fetchData('http://localhost:4000/api/v1/animals')

    console.log(cardInfo);


    return (
        <>
            <div className={styles.top}>
                <h1 className={styles.title}>Admin Side</h1>
                <form action={TilfoejDyrAction}>
                    <button className={styles.tilfoejKnap}>Tilføj dyr</button>
                </form>
            </div>

            {cardInfo.map((card) => (
                <CatCardAdmin key={card.id} src={card.asset.url} name={card.name} />
            ))}
        </>
    )
}