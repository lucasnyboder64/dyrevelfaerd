import { getAccessToken } from "./accessToken";

export default async function Auth() {
    const accessToken = await getAccessToken()

    if (!accessToken) return null

    const response = await fetch("http://localhost:4000/api/v1/users/me", {
        method: "GET",
        headers: {
            authorization: 'Bearer ' + accessToken
        },
        cache: "no-store"
    })

    if (!response.ok) return null

    let user = await response.json()
    return { user }
}