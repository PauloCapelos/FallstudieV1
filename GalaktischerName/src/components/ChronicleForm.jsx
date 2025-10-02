import { Form } from "react-router"

import Input from "./Input"
import Textarea from "./TextArea"
import Button from "./Button"
import ButtonGroup from "./ButtonGroup"

export default function ChronicleForm({ onCancel, method, chronicle = {} }) {
    return (
        <Form method={method}>
            <Input
                label="Titel: *"
                type="text"
                name="title"
                placeholder="Bitte einen Titel eingeben"
                defaultValue={chronicle.title}
            />

            <Textarea
                label="Text: *"
                name="text"
                placeholder="Bitte einen Text eingeben"
                defaultValue={chronicle.text}
            />

            <ButtonGroup>
                <Button type="submit">Speichern</Button>
                <Button type="button" secondary onClick={onCancel}>
                    Abbrechen
                </Button>
            </ButtonGroup>
        </Form>
    )
}
