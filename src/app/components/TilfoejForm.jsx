"use client"

import { useActionState } from 'react';
import TilfoejAction from './actions/tilfoejAction';
import styles from '../admin/admin.module.css';

const initialState = {
    values: {
        name: "",
        description: "",
        age: "",
    },

    errors: undefined
}

export default function TilfoejForm() {
    const [state, formAction, isPending] = useActionState(TilfoejAction, initialState)

    return (
        <form className={styles.form} action={formAction}>
            <div className={styles.inputs}>
                <label htmlFor="name">Navn:</label>
                <input type="text" name="name" defaultValue={state.values.name}></input>
                {state.errors?.name && <p>{state.errors.name}</p>}
            </div>

            <div className={styles.inputs}>
                <label htmlFor="description">Beskrivelse:</label>
                <textarea name="description" defaultValue={state.values.description}></textarea>
                {state.errors?.description && <p>{state.errors.description}</p>}
            </div>

            <div className={styles.inputs}>
                <label htmlFor="age">Antal Dage:</label>
                <input type="number" name="age" defaultValue={state.values.age ?? ""}></input>
                {state.errors?.age && <p>{state.errors.age}</p>}
            </div>

            <div className={styles.inputs}>
                <label htmlFor="assetId">ID på billedet af dyret:</label>
                <input type="text" name="assetId" defaultValue={state.values.assetId ?? ""}></input>
            </div>

            <div className={styles.input}>
                <label htmlFor="file">Upload din fil her: </label>
                <input type="file" name="file" id="file"></input>
                {state.errors?.file && <p>{state.errors.file}</p>}
            </div>

            {state.errors?.formError && <p role="alert">{state.errors.formError}</p>}

            <button type="submit" disabled={isPending}>{isPending ? "Opretter dyr" : "Opret Dyr"}</button>
        </form>
    )
}