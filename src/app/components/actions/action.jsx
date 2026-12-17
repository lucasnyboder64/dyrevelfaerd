"use server"

import { redirect } from 'next/navigation'
import * as zod from "zod"

export async function createPost(prevState, formData) {
    const name = formData.get('name')
    const email = formData.get('email')

    // Valider her
    const formSchema = zod.object({
        name: zod.string().trim().min(2, "Mindst en karakter").max(25, "max 25 kararktere"),
        email: zod.email("Skriv ordentlig mail").trim()
    })

    const validateData = formSchema.safeParse({ name, email })

    const response = await fetch("http://localhost:4000/api/v1/subscribers", {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({ name, email })
    })

    if (!validateData.success) {
        console.log(zod.flattenError(validateData.error).fieldErrors);
    } else {
        redirect(`/takkeside?name=${encodeURIComponent(name)}`)
    }

}