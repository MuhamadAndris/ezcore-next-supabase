"use client"

import { useEffect, useState } from "react"
import { OrderDateGroup } from "./order-date-group"
import { useOrderHistory } from "@/hooks/order/use-order-history"
import { useOrderPage } from "@/contexts/order/order-page-context"
import { Order } from "@/schemas/order.schema"

interface OrderHistoryProps {
    initialOrders?: Record<string, Order[]>
    shouldFetchOnMount?: boolean
}

export default function OrderHistory({
    initialOrders,
    shouldFetchOnMount = false,
}: OrderHistoryProps) {
    const [selectedDate, setSelectedDate] = useState<string | null>(null)
    const { orders, fetchOrder } = useOrderHistory(initialOrders)
    const { reloadRevision } = useOrderPage()

    useEffect(() => {
        if (reloadRevision === 0 && !shouldFetchOnMount) return
        fetchOrder()
    }, [fetchOrder, reloadRevision, shouldFetchOnMount])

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
