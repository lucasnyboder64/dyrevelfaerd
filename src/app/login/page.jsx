"use client"

import { useActionState } from 'react'
import styles from './login.module.css'
import { LoginAction } from '/src/app/components/actions/login.jsx'

export default function Login() {

    const initialState = {
        username: "",
        password: "",
        errors: undefined
    }

    const [state, loginAction, isPending] = useActionState(
        LoginAction,
        initialState
    )

    return (
        <section className={styles.login_container}>
            <form action={loginAction}>
                <h1 className={styles.title}>Log ind på din konto</h1>
                <div className={styles.inputs}>
                    <label htmlFor="username" className={styles.label}>Username</label>
                    <input type="text" placeholder="Username" name="username" className={styles.input} defaultValue={state.username} />
                    {state.errors?.username && (<p>{state.errors.username}</p>)}
                    <label htmlFor="password" className={styles.label}>Password</label>
                    <input type="password" placeholder="Password" name="password" className={styles.input} defaultValue={state.password} />

                    {state.errors?.password && (<p>{state.errors.password}</p>)}
                    {state.errors?.formError && (<p>{state.errors.formError}</p>)}
                </div>

                <button className={styles.login_button}>Log ind</button>
            </form>
        </section>
    )
}