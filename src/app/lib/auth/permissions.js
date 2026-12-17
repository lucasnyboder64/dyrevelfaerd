import { redirect } from 'next/navigation'
import Auth from "./index";
import { log } from 'console';

export async function requireUser() {
    const session = await Auth()

    if (!session?.user) {
        throw new Error("Unauthorized")
    }

    return session.user
}

export async function requirePageUser() {
    const session = await Auth()

    if (!session?.user) {
        redirect("/login")
    }

    return session.user
}