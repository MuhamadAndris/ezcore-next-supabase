"use client"

import { usePathname } from "next/navigation"
import LinkButton from "../ui/link-button"
import { cn } from "@/lib/utils"

export default function InventoryClinet() {
    const path = usePathname().split("/")[1]
    const isIncoming = path === "incoming"

    return (
        <div className="w-full">
            <div className="py-5 space-x-2">
                <LinkButton
                    href="/incoming"
                    variant={isIncoming ? "default" : "outline"}
                    className={cn(!isIncoming && "bg-popover")}
                >
                    Datang Barang
                </LinkButton>
                <LinkButton
                    href="/return"
                    variant={!isIncoming ? "default" : "outline"}
                    className={cn(isIncoming && "bg-popover")}
                >
                    Return
                </LinkButton>
            </div>
        </div>
    )
}
