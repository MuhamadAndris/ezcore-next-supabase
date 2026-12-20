import { formatDate } from "@/lib/format"
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardAction,
} from "../ui/card"
import StockCards from "./stock-cards"
import { IconPlus } from "@tabler/icons-react"
import LinkButton from "../ui/link-button"

export default function StockDashboard() {
    return (
        <Card className="pb-4!">
            <CardHeader>
                <CardTitle
                    className="
                        text-2xl
                        md:text-4xl
                    "
                >
                    Stock saat ini
                </CardTitle>
                <CardDescription className="text-sm md:text-md">
                    {formatDate(new Date())}
                </CardDescription>

                <CardAction>
                    <LinkButton
                        href="/inventory/new"
                        aria-label="Transaksi Inventory"
                    >
                        <IconPlus />
                    </LinkButton>
                </CardAction>
            </CardHeader>
            <StockCards />
        </Card>
    )
}
