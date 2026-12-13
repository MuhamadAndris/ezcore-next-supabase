import { toast } from "@/components/ui/toast"
import { createClient } from "@/lib/client"
import { devError, generateFileName } from "@/lib/utils"
import { Order } from "@/schemas/order.schema"
import { useCallback, useRef, useState } from "react"

const supabase = createClient()
export default function usePaymentProof() {
    const [isLoading, setIsLoading] = useState(false)
    const isSubmitting = useRef(false)

    const getUrl = useCallback(
        async (fileName: string | null) => {
            if (!fileName) return null

            try {
                const { data, error } = await supabase.storage
                    .from("paymentProofs")
                    .createSignedUrl(fileName, 60 * 10)

                if (error) throw error
                return data.signedUrl
            } catch (err) {
                devError(err)
                toast.add({
                    type: "error",
                    description: "Gagal memuat Foto nota!",
                })
                return null
            }
        }, []
    )

    const handleSubmit = async (file: File | null, orderId: Order["id"]) => {
        if (!file || !orderId || isSubmitting.current) return false

        isSubmitting.current = true
        setIsLoading(true)

        const fileName = generateFileName(file)

        const toastId = toast.add({
            type: "loading",
            description: "Menggunggah foto nota...",
        })

        try {
            const { error: ErrorUpload } = await supabase.storage
                .from("paymentProofs")
                .upload(fileName, file)

            if (ErrorUpload) throw ErrorUpload

            toast.update(toastId, {
                type: "loading",
                description: "Menyimpan perubahan data pesanan...",
            })

            const { error: errorUpdate } = await supabase
                .from("orders")
                .update({
                    paymentProof: fileName,
                })
                .eq("id", orderId)

            if (errorUpdate) throw errorUpdate

            toast.update(toastId, {
                type: "success",
                description: "Foto nota berhasil disimpan!",
            })

            return true
        } catch (err) {
            devError(err)

            const { error: errorRemove } = await supabase.storage
                .from("paymentProofs")
                .remove([fileName])

            if (errorRemove) devError(errorRemove)

            toast.update(toastId, {
                type: "error",
                description: "Gagal menyimpan foto nota",
            })

            return false
        } finally {
            isSubmitting.current = false
            setIsLoading(false)
        }
    }

    return {
        getUrl,
        onSubmit: handleSubmit,
        isLoading,
    }
}
