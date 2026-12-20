import { toast } from "@/components/ui/toast"
import { devError } from "@/lib/utils"
import {
    insertOrderSchema,
    insertOrderItemSchema,
} from "@/schemas/order.schema"
import { useCallback, useEffect, useState } from "react"
import { createClient } from "@/lib/client"
import { useTransaction } from "@/contexts/transaction-context"

export default function useOrder() {
    const {
        open,
        close,
        itemAction,
        toggle,
        isOpen,
        isLoading,
        setIsloading,
        items,
        setItems,
        totalAmount,
        totalItem,
        totalQty,
        agent: saler,
        setAgent: setSaler,
        date: purchasedAt,
        setDate: setPurchasedAt,
        file,
        setFile,
        fileNo,
        setFileNo,
    } = useTransaction()

    const [isDisabled, setIsDisabled] = useState(false)

    const handleSubmitOrder = useCallback(async () => {
        if (isLoading || totalItem < 1) return
        const toastId = toast.add({
            type: "loading",
            description: "Menyimpan...",
        })

        try {
            setIsloading(true)

            const supabase = createClient()

            // 1. Validate order
            const parsedOrder = insertOrderSchema.parse({
                saleByUserId: saler?.id,
                totalAmount,
                totalQty,
                purchasedAt,
            })

            // 2. Prepare order items
            const newOrderItems = items.map(({ product, qty }) => {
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
            setItems([])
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
            setIsloading(false)
        }
    }, [
        isLoading,
        setIsloading,
        saler,
        totalAmount,
        totalQty,
        items,
        setItems,
        totalItem,
        purchasedAt,
    ])

    useEffect(() => {
        const onChang = () => {
            setIsDisabled(
                items.length === 0 ||
                    fileNo === undefined ||
                    fileNo.trim() === ""
            )
        }

        onChang()
    }, [items, fileNo])

    return {
        items,
        itemAction,
        totalItem,
        totalAmount,
        totalQty,
        isLoading,
        isDisabled,

        isOpen,
        open,
        close,
        toggle,
        handleSubmit: handleSubmitOrder,
        saler,
        setSaler,
        purchasedAt,
        setPurchasedAt,
        file,
        setFile,
        fileNo,
        setFileNo,
    }
}
