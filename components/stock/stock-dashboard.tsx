import { formatDate } from "@/lib/format"
import { Card, CardHeader, CardTitle, CardDescription } from "../ui/card"
import StockCards from "./stock-cards"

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
            </CardHeader>
            <StockCards />
        </Card>
    )
}
