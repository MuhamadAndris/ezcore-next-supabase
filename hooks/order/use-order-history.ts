import { createClient } from "@/lib/client"
import { devError } from "@/lib/utils"
import { formatDate } from "@/lib/format"
import { Order, orderSchema } from "@/schemas/order.schema"
import { useCallback, useState } from "react"

export function useOrderHistory() {
    const [orders, setOrders] = useState<Record<string, Order[]>>({})

    const fetchOrder = useCallback(async () => {
        const supabase = createClient()

        try {
            const { data, error } = await supabase
                .from("orders")
                .select(
                    `
                        id, paymentProof, totalQty, totalAmount, createdAt, purchasedAt,
                        users (id, name),
                        orderItems(
                            productId, name, color, size, normalPrice, qty
                        )
                    `
                )
                .order("createdAt", { ascending: false })

            if (error) throw error

            const parsed = orderSchema.array().parse(data)

            const groupedOrders = parsed.reduce<Record<string, Order[]>>(
                (acc, order) => {
                    const date = formatDate(order.purchasedAt)

                    if (!acc[date]) {
                        acc[date] = []
                    }

                    acc[date].push(order)

                    return acc
                },
                {}
            )

            setOrders(groupedOrders)
        } catch (err) {
            devError(err)
        }
    }, [])

    return { orders, fetchOrder }
}
