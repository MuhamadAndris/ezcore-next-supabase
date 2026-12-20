import InventoryClinet from "@/components/inventory/inventory-clinet"
import { ReactNode } from "react"

export default async function InventoryLayout({
    children,
}: {
    children: ReactNode
}) {
    return (
        <div className="lg:container p-5 lg:mx-auto w-full">
            <h1 className="font-semibold text-xl">Datang Barang & Return</h1>
            <InventoryClinet />

            <div>{children}</div>
        </div>
    )
}
