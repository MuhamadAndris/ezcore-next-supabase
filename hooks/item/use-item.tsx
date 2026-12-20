import { Product } from "@/schemas/product.schema"
import { Item } from "@/types/cart"
import { useCallback, useMemo, useState } from "react"

export function useItem() {
    const [items, setItems] = useState<Item[]>([])

    const totalQty = items.reduce((total, acc) => {
        return total + acc.qty
    }, 0)

    const totalItem = items.length

    const totalAmount = items.reduce((acc, item) => {
        const price = item.product.normalPrice
        return acc + price * item.qty
    }, 0)

    const handleAddItem = useCallback((product: Product) => {
        setItems((prev) => {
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
        setItems((prev) => prev.filter((item) => item.product.id !== id))
    }, [])

    const handleAddQty = useCallback((id: number) => {
        setItems((prev) =>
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
        setItems((prev) =>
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
        setItems((prev) =>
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

    const itemAction = useMemo(() => {
        return {
            addItem: handleAddItem,
            deleteItem: handleDeleteItem,
            addQty: handleAddQty,
            reduceQty: handleReduceQty,
            editPrice: handleEditPrice,
        }
    }, [
        handleAddItem,
        handleDeleteItem,
        handleAddQty,
        handleReduceQty,
        handleEditPrice,
    ])

    return {
        items,
        setItems,
        totalAmount,
        totalItem,
        totalQty,
        itemAction,
    }
}
