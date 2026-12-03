import { useEffect, useState } from "react"
import { OrderDateGroup } from "./order-date-group"
import { useOrderHistory } from "@/hooks/order/use-order-history"
import { useOrderPage } from "@/contexts/order/order-page-context"

export default function OrderHistory() {
    const [selectedDate, setSelectedDate] = useState<string | null>(null)
    const { orders, fetchOrder } = useOrderHistory()
    const { reloadRevision } = useOrderPage()

    useEffect(() => {
        fetchOrder()
    }, [fetchOrder, reloadRevision])

    return (
        <div className="">
            {Object.entries(orders).map(([date, items]) => (
                <OrderDateGroup
                    key={date}
                    date={date}
                    items={items}
                    isSelected={selectedDate === date}
                    onSelect={setSelectedDate}
                />
            ))}
        </div>
    )
}
