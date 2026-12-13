import {
    IconBookDownload,
    IconDashboard,
    IconInboxOff,
    IconPackageImport,
    TablerIcon,
} from "@tabler/icons-react"
import {
    Card,
    CardAction,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../ui/card"

type StockCardProps = {
    label: string
    value: number
    description: string
    icon: TablerIcon
    unit: string
}

const CARDS: StockCardProps[] = [
    {
        label: "Total Stok",
        value: 248,
        description: "+25% form last month",
        icon: IconDashboard,
        unit: "pcs",
    },
    {
        label: "Stok menipis",
        value: 30,
        description: "+25% form last month",
        icon: IconBookDownload,
        unit: "produk",
    },
    {
        label: "Stok habis",
        value: 10,
        description: "+25% form last month",
        icon: IconInboxOff,
        unit: "produk",
    },
    {
        label: "Barang masuk",
        value: 70,
        description: "Bulan ini",
        icon: IconPackageImport,
        unit: "pcs",
    },
]

export default function StockCards() {
    return (
        <CardContent className="grid gap-3 grid-cols-4 md:grid-cols-4">
            {CARDS.map((card) => {
                const Icon = card.icon

                return (
                    <Card key={card.label} className="gap-0 bg-muted/50">
                        <CardHeader>
                            <CardTitle className="text-xs md:text-lg">
                                {card.label}
                            </CardTitle>
                            <CardAction>
                                <Icon className="hidden md:block w-4 md:w-7 h-4 md:h-7" />
                            </CardAction>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <p className="text-xl md:text-3xl font-semibold my-2 md:my-4">
                                <span>{card.value}</span>
                                <span className="text-muted-foreground text-xs">
                                    {" "}
                                    {card.unit}
                                </span>
                            </p>
                        </CardContent>
                        <CardFooter className="hidden md:flex">
                            <p className="text-[10px] md:text-xs truncate">
                                {" "}
                                {card.description}
                            </p>
                        </CardFooter>
                    </Card>
                )
            })}
        </CardContent>
    )
}
