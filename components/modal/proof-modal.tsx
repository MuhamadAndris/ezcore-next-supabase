import Image from "next/image"
import { Button } from "../ui/button"
import {
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog"
import { useEffect, useState } from "react"
import { Order } from "@/schemas/order.schema"
import usePaymentProof from "@/hooks/order/use-payment-proof"

interface ViewProofProps {
    fileName: string | null
    alt?: string
}

export function ViewProof({ fileName, alt = "Foto nota" }: ViewProofProps) {
    const [url, setUrl] = useState<string | null>(null)
    const { getUrl } = usePaymentProof()

    useEffect(() => {
        const getImageUrl = async () => {
            const result = await getUrl(fileName)
            if (!result) return
            setUrl(result)
        }

        getImageUrl()

        return () => {
            setUrl(null)
        }
    }, [fileName, getUrl])

    return (
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Foto Nota</DialogTitle>
            </DialogHeader>
            <div className="relative w-full aspect-square">
                {url && (
                    <Image
                        src={url}
                        alt={alt}
                        className="object-contain"
                        fill
                        sizes="384px"
                        unoptimized
                    />
                )}
            </div>
            <DialogFooter>
                <DialogClose
                    render={<Button variant="outline">Tutup</Button>}
                />
            </DialogFooter>
        </DialogContent>
    )
}

interface UploadProofProps {
    file: File
    orderId: Order["id"]
    onSubmitted?: (v: boolean) => void
}
export function UploadProof({ file, orderId, onSubmitted }: UploadProofProps) {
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
        }

        getUrl()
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
