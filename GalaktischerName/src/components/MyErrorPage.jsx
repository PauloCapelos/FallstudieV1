import { useRouteError } from "react-router"

export default function MyErrorPage() {
    const error = useRouteError()
    console.error(error) // Hier wird der Fehler in der Konsole geloggt

    return (
        <div>
            <h1>Hoppla, da ist etwas schiefgelaufen!</h1>
            <p>Wir bitten um Entschuldigung.</p>
        </div>
    )
}
