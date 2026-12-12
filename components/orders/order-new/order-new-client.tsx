"use client"

import { Header } from "@/components/orders/order-new/header"
import { Button } from "@/components/ui/button"
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemTitle,
} from "@/components/ui/item"
import { cn, devLog } from "@/lib/utils"
import { formatNumber } from "@/lib/format"
import { useOrderCart } from "@/hooks/order/use-order-cart"
import { useState } from "react"
import { Items } from "@/components/orders/order-new/items"
import SelectDate from "@/components/orders/order-new/select-date"
import { useIsMobile } from "@/hooks/use-mobile"
import SelectUser from "@/components/orders/order-new/select-saler"
import dynamic from "next/dynamic"
import { StoreUser } from "@/lib/query/user"

const SearchProductDialog = dynamic(
    () => import("@/components/products/search/search-product-dialog")
)

interface OrderNewClientProps {
    storeId: number
    defaultUser: StoreUser
    initialUsers?: StoreUser[]
}

export default function OrderNewClient({
    storeId,
    defaultUser,
    initialUsers,
}: OrderNewClientProps) {
    devLog("r casier page")

    // cart
    const {
        items,
        totalAmount,
        totalQty,
        totalItem,
        cartActions,
        orderDate,
        isLoading,
        setOrderDate,
        setSaleByUserId,
        submitOrder,
    } = useOrderCart()

    // dialog
    const [open, setOpen] = useState(false)

    const isMobile = useIsMobile()

    return (
        <div className="flex-1 max-h-dvh w-full grid grid-rows-[1fr_auto] md:grid-rows-1 md:grid-cols-[1fr_auto]">
            <div
                className={cn(
                    "relative",
                    open ? "overflow-y-hidden" : "overflow-y-auto "
                )}
            >
                {/* Header */}
                <Header onSearch={setOpen} />

                {/* item */}
                {isMobile && <Items items={items} cartActions={cartActions} />}

                {/* Search dialog */}
                <SearchProductDialog
                    open={!isMobile ? true : open}
                    onOpenChange={setOpen}
                    onSelect={cartActions.addItem}
                />
            </div>

            {/* info */}
            <div className="w-full md:w-90 z-50">
                <div className="h-full flex flex-col bg-popover border-border border-l">
                    <div className="flex-1 min-h-0 overflow-y-auto">
                        <div className="flex md:flex-col gap-3 pt-4 px-3 border-t">
                            {/* Date */}
                            <SelectDate
                                defaultDate={orderDate}
                                onSelect={setOrderDate}
                            />

                            {/* Saler */}
                            <SelectUser
                                storeId={storeId}
                                defaultUser={defaultUser}
                                initialUsers={initialUsers}
                                onSelect={(user) => setSaleByUserId(user.id)}
                            />
                        </div>
                        {/* selected item - desktop */}
                        {!isMobile && (
                            <div className="min-h-0 overflow-y-auto flex-1">
                                <Items
                                    className="bg-muted/30 border-border/50"
                                    items={items}
                                    cartActions={cartActions}
                                />
                            </div>
                        )}
                    </div>

                    {/* bar total */}
                    <Item>
                        <ItemContent className="gap-0">
                            <ItemDescription>
                                {totalItem} item · {totalQty} pcs
                            </ItemDescription>
                            <ItemTitle>
                                Rp
                                <span className="font-semibold text-2xl">
                                    {formatNumber(totalAmount)}
                                </span>
                            </ItemTitle>
                        </ItemContent>
                        <ItemActions>
                            <Button
                                size="lg"
                                className="px-5"
                                disabled={isLoading || totalItem < 1}
                                onClick={submitOrder}
                            >
                                {isLoading ? "Menyimpan..." : "Place Order"}
                            </Button>
                        </ItemActions>
                    </Item>
                </div>
            </div>
        </div>
    )
}
