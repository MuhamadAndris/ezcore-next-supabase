import IncomingClient from "@/components/inventory/inventory-incoming/incoming-client"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Datang Barang",
}

export default function IncomingPage() {
    return <IncomingClient />
}
