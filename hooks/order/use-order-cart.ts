import { toast } from "@/components/ui/toast"
import { createClient } from "@/lib/client"
import { devError } from "@/lib/utils"
import {
    insertOrderItemSchema,
    insertOrderSchema,
} from "@/schemas/order.schema"
import { Product } from "@/schemas/product.schema"
import { useCallback, useMemo, useState } from "react"

type CartType = {
    product: Product
    qty: number
}

export function useOrderCart() {
    const [cart, setCart] = useState<CartType[]>([])
    const [purchasedAt, setPurchasedAt] = useState<Date>(new Date)
    const [saleByUserId, setSaleByUserId] = useState<number>(1) // note: nanti ganti dengan session
    const totalQty = cart.reduce((total, acc) => {
        return total + acc.qty
    }, 0)
    const totalItem = cart.length
    const totalAmount = cart.reduce((acc, item) => {
        const price = item.product.normalPrice
        return acc + price * item.qty
    }, 0)
    const [isLoading, setIsLoading] = useState(false)

    const handleAddItem = useCallback((product: Product) => {
        setCart((prev) => {
            const exists = prev.some((c) => c.product.id === product.id)

            if (exists)
                return prev.map((c) =>
                    c.product.id === product.id
                        ? {
                            ...c,
                            qty: c.qty + 1,
                        }
                        : c
                )

            return [
                {
                    qty: 1,
                    product: product,
                },
                ...prev,
            ]
        })
    }, [])

    const handleDeleteItem = useCallback((id: number) => {
        setCart((prev) => prev.filter((item) => item.product.id !== id))
    }, [])

    const handleAddQty = useCallback((id: number) => {
        setCart((prev) =>
            prev.map((c) =>
                c.product.id === id
                    ? {
                        ...c,
                        qty: c.qty + 1,
                    }
                    : c
            )
        )
    }, [])

    const handleReduceQty = useCallback((id: number) => {
        setCart((prev) =>
            prev
                .map((c) =>
                    c.product.id === id && c.qty > 0
                        ? {
                            ...c,
                            qty: c.qty - 1,
                        }
                        : c
                )
                .filter((c) => c.qty > 0)
        )
    }, [])

    const handleEditPrice = useCallback((id: number, newPrice: number) => {
        setCart((prev) =>
            prev.map((c) =>
                c.product.id === id
                    ? {
                        ...c,
                        product: {
                            ...c.product,
                            normalPrice: newPrice,
                        },
                    }
                    : c
            )
        )
    }, [])

    const handleSubmitOrder = useCallback(async () => {
        if (isLoading || totalItem < 1) return
        const toastId = toast.add({
            type: "loading",
            description: "Menyimpan...",
        })

        try {
            setIsLoading(true)

            const supabase = createClient()

            // 1. Validate order
            const parsedOrder = insertOrderSchema.parse({
                saleByUserId,
                totalAmount,
                totalQty,
                purchasedAt
            })

            // 2. Prepare order items
            const newOrderItems = cart.map(({ product, qty }) => {
                const { id, ...productItem } = product

                return {
                    ...productItem,
                    productId: id,
                    qty,
                }
            })

            // 3. Validate order items
            // orderId akan dibuat oleh database
            const parsedOrderItems = insertOrderItemSchema
                .array()
                .parse(newOrderItems)

            // 4. Execute RPC
            const { error } = await supabase.rpc("create_order", {
                p_order: parsedOrder,
                p_items: parsedOrderItems,
            })

            if (error) throw error
            setCart([])
            toast.update(toastId, {
                type: "success",
                description: "Berhasil menyimpan pesanan.",
            })
        } catch (err) {
            devError(err)
            toast.update(toastId, {
                type: "error",
                description: "Gagal menyimpan pesanan!",
            })
        } finally {
            setIsLoading(false)
        }
    }, [isLoading, saleByUserId, totalAmount, totalQty, cart, totalItem, purchasedAt])

    const cartActions = useMemo(
        () => {
            return {
                addItem: handleAddItem,
                deleteItem: handleDeleteItem,
                addQty: handleAddQty,
                reduceQty: handleReduceQty,
                editPrice: handleEditPrice,
            }
        }, [handleAddItem, handleDeleteItem, handleAddQty, handleReduceQty, handleEditPrice]
    )

    return {
        items: cart,
        totalAmount,
        totalItem,
        totalQty,
        orderDate: purchasedAt,
        isLoading,
        setOrderDate: setPurchasedAt,
        setSaleByUserId,
        submitOrder: handleSubmitOrder,
        cartActions,
    }
}
