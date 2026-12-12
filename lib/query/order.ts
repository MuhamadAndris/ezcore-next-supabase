import { formatDate } from "@/lib/format"
import { createClient } from "@/lib/client"
import { devError } from "@/lib/utils"
import { Order, orderSchema } from "@/schemas/order.schema"
import type { SupabaseClient } from "@supabase/supabase-js"

export async function getOrdersQuery(
    supabaseClient?: SupabaseClient
): Promise<Record<string, Order[]>> {
    const supabase = supabaseClient ?? createClient()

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

        return parsed.reduce<Record<string, Order[]>>((acc, order) => {
            const date = formatDate(order.purchasedAt)

            if (!acc[date]) {
                acc[date] = []
            }

            acc[date].push(order)

            return acc
        }, {})
    } catch (err) {
        devError(err)
        throw err
    }
}
