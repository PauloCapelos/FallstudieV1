import { useState } from "react"
import { useLoaderData, useActionData } from "react-router"
import ChronicleForm from "@/components/ChronicleForm"
import { useParams } from "react-router"
import { fetchChronicleById } from "@/lib/chronicles"

async function clientLoader({ params }) {
    return await fetchChronicleById(params.id)
}

export default function ChronicleEditRoute() {
    const params = useParams()
    const data = useLoaderData()
    console.log(data)

    return (
        <main>
            <h2>Bearbeite eine Chronicle</h2>
            <ChronicleForm />
        </main>
    )
}

ChronicleEditRoute.loader = clientLoader
