import Button from "@/components/Button"
import ButtonGroup from "@/components/ButtonGroup"
import Chronicle from "@/components/Chronicle"
import Input from "@/components/Input"
import LinkButton from "@/components/LinkButton"
import TextArea from "@/components/TextArea"
import { Link, useParams, useNavigate } from "react-router"
import { fetchChronicleById } from "@/lib/chronicles"
import { useLoaderData } from "react-router"

async function clientLoader({ params }) {
    return await fetchChronicleById(params.id)
}

export default function ChronicleDetailRoute() {
    const params = useParams()
    const data = useLoaderData()
    console.log(data)

    const navigation = data.id - 1
    return (
        <>
            <h1>{data.title}</h1>
            <p>{data.text}</p>
            <LinkButton to={"/"} secondary>
                Zurück
            </LinkButton>
            <LinkButton to={`/chronicles/${params.id}/edit`} secondary>
                Bearbeiten
            </LinkButton>
        </>
    )
}

ChronicleDetailRoute.loader = clientLoader
