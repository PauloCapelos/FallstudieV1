import { useState } from "react"
import { useLoaderData, useActionData } from "react-router"
import ChronicleForm from "@/components/ChronicleForm"
import { useParams } from "react-router"
import { fetchChronicleById, updateChronicle } from "@/lib/chronicles"
import { useNavigate } from "react-router"
import { redirect } from "react-router"

async function clientLoader({ params }) {
    return await fetchChronicleById(params.id)
}

async function clientAction({ request, params }) {
    const formData = await request.formData()
    const chronicle = Object.fromEntries(formData)
    chronicle.id = params.id
    await updateChronicle(chronicle)
    console.log(chronicle)
    return redirect(`/chronicles/${params.id}`)
}

export default function ChronicleEditRoute() {
    const params = useParams()
    const data = useLoaderData()
    console.log(data)

    const navigate = useNavigate()
    const goBack = () => {
        navigate(`/chronicles/${params.id}`)
    }

    return (
        <main>
            <h2>Bearbeite eine Chronicle</h2>
            <ChronicleForm chronicle={data} onCancel={goBack} method={"post"} />
        </main>
    )
}

ChronicleEditRoute.loader = clientLoader
ChronicleEditRoute.action = clientAction
