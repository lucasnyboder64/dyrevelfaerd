"use server"

import * as z from "zod"
import { getAccessToken } from "../../lib/auth/accessToken"
import { redirect } from "next/navigation"
import { requireUser } from "../../lib/auth/permissions"
import { log } from "console"

const createAnimalSchema = z.object({
    name: z.string().min(2, "Minimum 2 karakterer"),
    description: z.string().min(10, "Mindst 10 karakterer lang"),
    age: z.coerce.number().positive("Alder skal være positiv"),
    assetId: z.coerce.number()
        .gte(2, "Vælg gyldigt id til dyr").lte(10, "Vælg gyldigt id til dyr")
})


export default async function TilfoejAction(prevState, formData) {
    await requireUser()

    console.log("testlala")

    const data = Object.fromEntries(formData)
    const validated = createAnimalSchema.safeParse(data)
    const accessToken = getAccessToken()

    if (!validated.success) {
        return {
            values: { ...data }, errors: z.flattenError(validated.error).fieldErrors
        }
    }

    const response = await fetch("http://localhost:4000/api/v1/animals", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            Authorization: "Bearer" + accessToken
        },
        body: JSON.stringify({
            ...validated.data
        })
    })

    // return { values: { ...data }, errors: undefined }

    const createdAnimal = await response.json()

    if (createdAnimal) {
        console.log("test")
        redirect("/admin")
    }
}