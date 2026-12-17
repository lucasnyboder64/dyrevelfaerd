"use client"

import { useActionState, useRef, useState } from 'react';
import styles from '../home.module.css'
import { createPost } from '/src/app/components/actions/action.jsx'
import * as z from "zod";
import { create } from 'node:domain';

export default function Nyhedsbrev() {

    const initialState = {
        name: "",
        email: ""
    }

    const [state, newsletterAction, isPending] = useActionState(createPost, initialState)

    return (
        <section className={styles.nyhedsbrev}>
            <div className={styles.tilmeld_nyhedsbrev}>
                <h2>Tilmeld dig vores nyhedsbrev</h2>
                <p>Få inspiration og nyheder om dyrevelfærd</p>
                <p>og vores arbejde, direkte i din indbakke.</p>
            </div>

            <form className={styles.signup} action={newsletterAction}>
                <label htmlFor="name" className={styles.sronly}>Name</label>
                <input
                    type="text"
                    className={styles.input}
                    placeholder="Navn"
                    name="name"
                />

                <label htmlFor="email" className={styles.sronly}>Email</label>
                <input
                    type="email"
                    placeholder="Email"
                    className={styles.input}
                    name="email"
                />

                <button
                    type="submit"
                    className={styles.tilmeld_knap}
                >
                    Tilmeld
                </button>

                <p className={styles.error}></p>
            </form>
        </section>
    )
}
