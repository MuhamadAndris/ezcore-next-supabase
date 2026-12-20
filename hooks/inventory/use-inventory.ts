import { useCallback, useEffect, useState } from "react"
import { useTransaction } from "@/contexts/transaction-context"
import { createClient } from "@/lib/client"
import { toast } from "@/components/ui/toast"
import { devError } from "@/lib/utils"

type IncomingItem = {
    productId: number
    sku: string
    name: string
    color: string | null
    size: string | null
    category: string
    subCategory: string
    brand: string
    normalPrice: number
    qty: number
}

interface CreateIncomingParams {
    storeId: number
    sentByUserId: number
    receivedByUserId: number
    deliveryImage: string | null
    items: IncomingItem[]
}

interface CreateIncomingResponse {
    success: boolean
    incomingId: number
    totalQty: number
    totalAmount: number
    processedProducts: number
    status: "processed"
    message: string
}

type User = {
    id: number
    name: string
}

export async function createAndProcessIncoming(params: CreateIncomingParams) {
    const supabase = createClient()

    const { data, error } = await supabase.rpc("create_and_process_incoming", {
        p_store_id: params.storeId,
        p_sent_by_user_id: params.sentByUserId,
        p_received_by_user_id: params.receivedByUserId,
        p_delivery_image: params.deliveryImage,
        p_items: params.items,
    })

    if (error) throw new Error(error.message)

    return data as CreateIncomingResponse
}

export default function useInventory() {
    const {
        isLoading,
        setIsloading,
        open,
        close,
        items,
        itemAction,
        toggle,
        isOpen,
        setItems,
        totalAmount,
        totalItem,
        totalQty,
        file,
        setFile,
        agent: reciver,
        setAgent: setReciver,
        fileNo: toNumber,
        setFileNo: setToNumber,
        date: recivedDate,
        setDate: setReciptDate,
    } = useTransaction()

    const [isDisabled, setIsDisabled] = useState(false)

    const [action, setAction] = useState<"Incoming" | "Return">("Incoming")
    const [suplier, setSuplier] = useState<User | undefined>()

    const handleClear = useCallback(() => {
        setItems([])
        setToNumber(undefined)
        setFile(undefined)
    }, [setItems, setToNumber, setFile])

    const handleSubmit = useCallback(async () => {
        if (isLoading) return
        if (!suplier) return
        if (!reciver) return

        const toastId = toast.add({
            type: "loading",
            title: "Menyimpan...",
        })

        try {
            setIsloading(true)

            const currentItems = items.map((item) => {
                const { id, ...info } = item.product

                return {
                    ...info,
                    productId: id,
                    qty: item.qty,
                }
            })

            const result = await createAndProcessIncoming({
                deliveryImage: "",
                items: currentItems,
                receivedByUserId: reciver.id,
                sentByUserId: suplier.id,
                storeId: 1,
            })

            if (!result.success) throw new Error(result.message)

            toast.update(toastId, {
                type: "success",
                title: "Berhasil disimpan",
                description: "Stok berhasil diperbarui",
            })

            handleClear()
        } catch (error) {
            devError("Incoming error:", error)

            toast.update(toastId, {
                type: "error",
                description:
                    error instanceof Error
                        ? error.message
                        : "Gagal memproses incoming",
            })
        } finally {
            setIsloading(false)
        }
    }, [isLoading, setIsloading, items, reciver, suplier, handleClear])

    useEffect(() => {
        const onChang = () => {
            setIsDisabled(
                items.length === 0 ||
                    toNumber === undefined ||
                    toNumber === "" ||
                    suplier === undefined
            )
        }

        onChang()
    }, [items, toNumber, suplier])

    return {
        items,
        itemAction,
        totalItem,
        totalAmount,
        totalQty,
        isLoading,
        isDisabled,
        isToNumberEmpty: !toNumber,
        isSuplierEmpty: !suplier,

        isOpen,
        open,
        close,
        toggle,
        handleSubmit,

        reciver,
        setReciver,
        recivedDate,
        setReciptDate,
        suplier,
        setSuplier,
        toNumber,
        setToNumber,
        file,
        setFile,
        action,
        setAction,
    }
}
