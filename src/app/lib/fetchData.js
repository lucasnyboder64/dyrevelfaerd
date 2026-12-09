"use server"

export async function fetchData(url) {
    "use cache"
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Kunne ikke hente data fra API'et");
    }

    const posts = await response.json();
    return posts;
}