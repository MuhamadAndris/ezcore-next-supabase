import { Button } from "@/components/ui/button"
import { CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
    Item,
    ItemMedia,
    ItemContent,
    ItemTitle,
    ItemDescription,
} from "@/components/ui/item"
import { toast } from "@/components/ui/toast"
import { useModal } from "@/contexts/modal-context"
import { useOrderPage } from "@/contexts/order/order-page-context"
import { compressImage } from "@/lib/image"
import { formatNumber } from "@/lib/format"
import { Order, OrderItem } from "@/schemas/order.schema"
import { IconReceipt, IconLuggage, IconCameraPlus } from "@tabler/icons-react"
import { useRef } from "react"
import dynamic from "next/dynamic"

export function OrderProductList({ order }: { order: Order }) {
    const ViewProof = dynamic(() => import("@/components/modal/view-proof"))
    const UploadProof = dynamic(() => import("@/components/modal/upload-proof"))

    const { openModal, closeModal } = useModal()
    const { reloadPage } = useOrderPage()

    const handleOpenModal = () => {
        openModal(
            <ViewProof fileName={order.paymentProof} alt={String(order.id)} />
        )
    }

    const inputRef = useRef<HTMLInputElement>(null)

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        const compressed = await compressImage(file)

        // max 2 mb
        if (compressed.size > 2 * 1024 * 1024) {
            toast.add({
                type: "error",
                title: "Ukuran foto maximal 2 MB",
            })
            return
        }

        openModal(
            <UploadProof
                file={compressed}
                orderId={order.id}
                onSubmitted={(isSubmitted) => {
                    if (isSubmitted) {
                        reloadPage()
                        closeModal()
                    }
                }}
            />
        )
    }

    return (
        <>
            <CardContent className="px-0">
                {order.orderItems.map((i) => (
                    <OrderProductItem key={i.productId} item={i} />
                ))}
            </CardContent>
            <CardFooter className="bg-transparent border-t-muted/70">
                {order.paymentProof ? (
                    <Button
                        variant="outline"
                        className="ml-auto text-xs"
                        onClick={handleOpenModal}
                    >
                        <IconReceipt />
                        Lihat Foto Nota
                    </Button>
                ) : (
                    <>
                        <Input
                            ref={inputRef}
                            type="file"
                            capture="environment"
                            accept="image/png, image/webp, image/jpg"
                            className="hidden"
                            onChange={handleFileChange}
                        />
                        <Button
                            className="ml-auto text-xs"
                            variant="outline"
                            onClick={() => inputRef.current?.click()}
                        >
                            <IconCameraPlus /> Ambil Foto Nota
                        </Button>
                    </>
                )}
            </CardFooter>
        </>
    )
}

export function OrderProductItem({ item }: { item: OrderItem }) {
    const desc = [item.name, item.color, item.size].filter(Boolean).join(" ")

    return (
        <Item className="gap-0 hover:bg-muted rounded-none pl-7 border-t-muted/70">
            <ItemMedia variant="image">
                <IconLuggage />
            </ItemMedia>
            <ItemContent className="gap-0">
                <ItemTitle className="text-xs">{desc}</ItemTitle>
                <ItemDescription className="text-xs">
                    Rp. {formatNumber(item.normalPrice)} · {item.qty} pcs
                </ItemDescription>
            </ItemContent>
        </Item>
    )
}
