import InventoryNew from "@/components/inventory/inventory-new/inventory-new"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Datang & Return barang",
}

export default async function InventoryNewPage() {
    return <InventoryNew />
}
