export default async function LoggetIndSide({ searchParams }) {
    const { username } = await searchParams
    return (
        <h1>Du er nu logget ind {username} !</h1>
    )
}