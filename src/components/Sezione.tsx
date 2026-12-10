import type { ReactNode } from 'react'

interface SezioneProps {
    id: string
    titolo: string
    children: ReactNode
}

export default function Sezione({ id, titolo, children }: SezioneProps) {
    return (
        <section id={id} className="grid gap-6 border-t border-line py-14 md:grid-cols-[12rem_1fr]">
            <h2 className="font-display text-3xl font-semibold">{titolo}</h2>
            <div>{children}</div>
        </section>
    )
}   