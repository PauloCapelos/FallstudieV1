import { Outlet } from "react-router"
import styles from "./App.module.css"
import ChronicleCreateRoute from "./routes/ChronicleCreateRoute"
import LinkButton from "./components/LinkButton"

export default function App() {
    return (
        <>
            {" "}
            <header>
                <LinkButton to={"/chronicles/create"} className={styles.header} secondary>
                    Neue Chronick erstellen
                </LinkButton>
            </header>
            <main className={styles.main}>
                <Outlet />
            </main>
        </>
    )
}
