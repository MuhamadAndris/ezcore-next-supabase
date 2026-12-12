import { devError } from "@/lib/utils"
import { getOrdersQuery } from "@/lib/query/order"
import { Order } from "@/schemas/order.schema"
import { useCallback, useState } from "react"

export function useOrderHistory(initialOrders: Record<string, Order[]> = {}) {
    const [orders, setOrders] = useState<Record<string, Order[]>>(initialOrders)

    const fetchOrder = useCallback(async () => {
        try {
            const groupedOrders = await getOrdersQuery()
            setOrders(groupedOrders)
        } catch (err) {
            devError(err)
        }
    }, [])

    return { orders, fetchOrder }
}
