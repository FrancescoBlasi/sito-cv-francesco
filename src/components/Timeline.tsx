export interface Tappa {
    periodo: string
    titolo: string
    luogo: string
    descrizione: string
}

interface TimelineProps {
    tappe: Tappa[]
}

export default function Timeline({ tappe }: TimelineProps) {
    return (
        <ol className="space-y-8 border-l-2 border-cobalt/30 pl-6">
            {tappe.map((tappa) => (
                <li key={tappa.titolo} className="relative">
                    <span className="absolute -left-7.75 top-1.5 size-3 rounded-full bg-cobalt ring-4 ring-paper"></span>
                    <p className="text-sm font-semibold text-cobalt">{tappa.periodo}</p>
                    <h3 className="mt-1 text-xl font-semibold">{tappa.titolo}</h3>
                    <p className="text-muted">{tappa.luogo}</p>
                    <p className="mt-2 max-w-prose leading-relaxed">{tappa.descrizione}</p>
                </li>
            ))}
        </ol>
    )
}