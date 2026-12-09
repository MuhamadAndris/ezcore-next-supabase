import { Product } from "@/schemas/product.schema"
import { useCallback, useState } from "react"

type CartType = {
    product: Product
    qty: number
}

export function useOrderCart() {
    const [cart, setCart] = useState<CartType[]>([])
    const [orderDate, setOrderDate] = useState<Date | undefined>(undefined)
    const totalQty = cart.reduce((total, acc) => {
        return total + acc.qty
    }, 0)
    const totalItem = cart.length
    const totalAmount = cart.reduce((acc, item) => {
        const price = item.product.normalPrice
        return acc + price * item.qty
    }, 0)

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

    return {
        items: cart,
        totalAmount,
        totalItem,
        totalQty,
        orderDate,
        setOrderDate,
        cartActions: {
            addItem: handleAddItem,
            deleteItem: handleDeleteItem,
            addQty: handleAddQty,
            reduceQty: handleReduceQty,
            editPrice: handleEditPrice,
        },
    }
}
