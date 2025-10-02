import Button from "@/components/Button"
import ButtonGroup from "@/components/ButtonGroup"
import Chronicle from "@/components/Chronicle"
import Input from "@/components/Input"
import LinkButton from "@/components/LinkButton"
import TextArea from "@/components/TextArea"
import { data, Link, useParams } from "react-router"
import { fetchChronicles } from "@/lib/chronicles"
import { useLoaderData } from "react-router"

async function clientLoader() {
    return await fetchChronicles()
}

export default function ChronicleListRoute() {
    const data = useLoaderData()
    console.log(data)

    return (
        <div>
            <h1>Chroniken der Sternenföderation </h1>
            {data.map((dataset) => {
                return (
                    <Chronicle
                        key={dataset.id}
                        title={dataset.title}
                        text={dataset.text}
                        url={`/chronicles/${dataset.id}`}
                    />
                )
            })}
        </div>
    )
}

ChronicleListRoute.loader = clientLoader
