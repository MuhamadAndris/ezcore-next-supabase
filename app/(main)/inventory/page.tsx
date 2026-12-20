import StockDashboard from "@/components/stock/stock-dashboard"
import StockMovment from "@/components/stock/stock-movment"
import StockTable from "@/components/stock/stock-table"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Stock",
}

export default async function StockPage() {
    return (
        <div className="w-full p-4 lg:container mx-auto space-y-5">
            <StockDashboard />

            <div className="flex flex-col md:flex-row gap-5">
                <StockTable className="flex-1" />
                <StockMovment />
            </div>
        </div>
    )
}
