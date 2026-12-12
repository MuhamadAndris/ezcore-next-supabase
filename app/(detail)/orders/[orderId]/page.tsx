import type { Metadata } from "next"

interface Props {
    params: Promise<{
        orderId: string
    }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { orderId } = await params
    return {
        title: `Order #${orderId}`,
    }
}

export default async function OrderDetail({ params }: Props) {
    const { orderId } = await params

    return <h1>Order Id yang di terima: {orderId}</h1>
}
