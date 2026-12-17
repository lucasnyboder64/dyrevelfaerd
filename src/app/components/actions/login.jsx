"use server"

import { error, log } from 'console'
import { redirect } from 'next/navigation'
import * as zod from "zod"
import { cookies } from 'next/headers'

export async function LoginAction(prevState, formData) {
    const username = formData.get('username')
    const password = formData.get('password')

    // Valider her
    const formSchema = zod.object({
        username: zod.string().min(1, "Username skal udfyldes"),
        password: zod.string().min(1, "Password skal udfyldes")
    })

    const validateData = formSchema.safeParse({
        username,
        password
    })

    if (!validateData.success) {
        console.log(zod.flattenError(validateData.error).fieldErrors);
        return {
            username,
            password,
            errors: zod.flattenError(validateData.error).fieldErrors
        }
    }

    const result = await fetch("http://localhost:4000/auth/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: validateData.data?.username,
            password: validateData.data?.password
        })
    })



    if (!result.ok) {
        return {
            username,
            password,
            errors: {
                formError: "Brugernavn eller adgangskode ikke korrekt"
            }
        }

    } else {
        const data = await result.json()
        const cookieStore = await cookies()
        cookieStore.set("accessToken", data.token, {
            maxAge: 60 * 60,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        })
        redirect("/admin")
    }

}