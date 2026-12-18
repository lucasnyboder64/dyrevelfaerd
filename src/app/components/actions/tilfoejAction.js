"use server"

import * as z from "zod"
import { getAccessToken } from "../../lib/auth/accessToken"
import { redirect } from "next/navigation"
import { requireUser } from "../../lib/auth/permissions"

const createAnimalSchema = z.object({
    name: z.string().min(2, "Minimum 2 karakterer"),
    description: z.string().min(10, "Mindst 10 karakterer lang"),
    age: z.coerce.number().positive("Alder skal være positiv"),
    file: z.file().max(2_000_000, "Maks 2 mb").mime(["image/jpeg"], "Filen skal være i jpg format"),
    assetId: z.coerce.number().gte(2, "Vælg gyldigt id til dyr").lte(10, "Vælg gyldigt id til dyr")
})

export default async function TilfoejAction(prevState, formData) {
    await requireUser()

    const data = Object.fromEntries(formData)
    const validated = createAnimalSchema.safeParse(data)
    const accessToken = await getAccessToken()

    if (!validated.success) {
        return {
            values: { ...data }, errors: z.flattenError(validated.error).fieldErrors
        }
    }

    const assetResponse = await fetch("http://localhost:4000/api/v1/assets", {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + accessToken,
        },
        body: formData
    })

    const asset = await assetResponse.json()
    console.log(asset)

    const response = await fetch("http://localhost:4000/api/v1/animals", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            "Authorization": "Bearer " + accessToken
        },
        body: JSON.stringify({
            ...validated.data, assetId: asset.id
        })
    })

    if (response.ok) {
        redirect("/admin")
    }

    return {
        values: { ...data },
        errors: {
            formError: "Dyret kunne ikke oprettes. Kontroller login og billedets ID."
        }
    }
}