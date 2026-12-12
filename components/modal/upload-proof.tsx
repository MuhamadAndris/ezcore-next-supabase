import usePaymentProof from "@/hooks/order/use-payment-proof"
import { Order } from "@/schemas/order.schema"
import { useState, useEffect } from "react"
import {
    DialogContent,
    DialogHeader,
    DialogFooter,
    DialogTitle,
    DialogClose,
} from "../ui/dialog"
import Image from "next/image"
import { Button } from "../ui/button"

interface UploadProofProps {
    file: File
    orderId: Order["id"]
    onSubmitted?: (v: boolean) => void
}
export default function UploadProof({
    file,
    orderId,
    onSubmitted,
}: UploadProofProps) {
    const [url, setUrl] = useState<string | null>(null)
    const { onSubmit, isLoading } = usePaymentProof()

    const handleSumbmit = async () => {
        const isSubmitted = await onSubmit(file, orderId)
        onSubmitted?.(isSubmitted)
    }

    useEffect(() => {
        const getUrl = () => {
            const path = URL.createObjectURL(file)
            setUrl(path)
            return path
        }

        const path = getUrl()

        return () => {
            URL.revokeObjectURL(path)
        }
    }, [file, setUrl])

    return (
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Foto Nota</DialogTitle>
            </DialogHeader>
            <div className="relative w-full aspect-square">
                {url && (
                    <Image
                        src={url}
                        alt="preview"
                        className="object-contain"
                        fill
                        sizes="384px"
                        unoptimized
                    />
                )}
            </div>
            <DialogFooter>
                <Button onClick={handleSumbmit} disabled={isLoading}>
                    {isLoading ? "Menyimpan ..." : "Simpan"}
                </Button>
                <DialogClose
                    render={<Button variant="outline">Tutup</Button>}
                />
            </DialogFooter>
        </DialogContent>
    )
}
