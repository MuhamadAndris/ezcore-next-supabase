import { formatDate } from "@/lib/format"
import DashboardProduct from "../products/dashboard-products"
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "../ui/card"

export default function StockClient() {
    return (
        <div className="w-full">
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
                <CardContent>
                    <DashboardProduct />
                </CardContent>
            </Card>
        </div>
    )
}
