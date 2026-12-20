"use client"

import { Button } from "@/components/ui/button"
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemTitle,
} from "@/components/ui/item"
import { cn } from "@/lib/utils"
import { formatNumber } from "@/lib/format"
import SelectDate from "@/components/orders/order-new/select-date"
import SelectUser from "@/components/orders/order-new/select-user"
import { StoreUser } from "@/lib/query/user"
import PickToNumber from "@/components/inventory/inventory-new/pick-to-number"
import {
    Transaction,
    TransactionHeader,
    TransactionContent,
    TransactionFooter,
} from "@/components/template/transaction"
import AppHeader from "@/components/ui/app-header"
import { IconPlus } from "@tabler/icons-react"
import CartItem from "./cart-item"
import useOrder from "@/hooks/order/use-order"

interface OrderNewClientProps {
    storeId: number
    initialUsers?: StoreUser[]
}

export default function OrderNewClient({
    storeId,
    initialUsers,
}: OrderNewClientProps) {
    // cart
    const {
        items,
        itemAction,
        totalItem,
        totalAmount,
        totalQty,
        isLoading,
        isDisabled,

        open,
        handleSubmit,

        saler,
        setSaler,
        purchasedAt,
        setPurchasedAt,
        fileNo,
        setFileNo,
        file,
        setFile,
    } = useOrder()

    return (
        <Transaction>
            <TransactionHeader>
                <AppHeader title="Penjualan" />
            </TransactionHeader>
            <TransactionContent>
                {/* Information basic */}
                <div>
                    <p className="text-muted-foreground mb-2">Infomasi Dasar</p>
                    <div className="space-y-2">
                        {/* date */}
                        <SelectDate
                            label="Tanggal terjual"
                            value={purchasedAt}
                            onValueChange={setPurchasedAt}
                        />

                        <div>
                            <PickToNumber
                                label="Nota"
                                variant="default"
                                img={file}
                                to={fileNo}
                                onToChage={setFileNo}
                                onImgChange={setFile}
                                className={cn(
                                    !fileNo && "border-destructive/40"
                                )}
                            />
                            {!fileNo && (
                                <p className="text-xs text-destructive">
                                    harap masukan no NOTA *
                                </p>
                            )}
                        </div>

                        {/* reciver */}
                        <SelectUser
                            value={saler}
                            initialUsers={initialUsers}
                            onValueChange={setSaler}
                            storeId={storeId}
                            label="Penjual/SA"
                        />
                    </div>
                </div>

                {/* Items */}
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <p className="text-muted-foreground">Item</p>
                        <Button className="cursor-pointer" onClick={open}>
                            <IconPlus />
                        </Button>
                    </div>

                    <div className="space-y-2 p-0">
                        {items.length > 0 ? (
                            items.map((item) => (
                                <CartItem
                                    action="delivery"
                                    stockBefore={0}
                                    stockAfter={1}
                                    className="dark:bg-muted/30 dark:border-border/50"
                                    cartActions={itemAction}
                                    key={item.product.id}
                                    item={item}
                                />
                            ))
                        ) : (
                            <p className="m-5 text-muted-foreground text-xs text-center border border-border/80 rounded-lg p-5 bg-muted/20">
                                Belum ada item. Cari dan ketuk produk di daftar
                                untuk menambahkan.
                            </p>
                        )}
                    </div>
                </div>
            </TransactionContent>
            <TransactionFooter>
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
                    <ItemActions className="flex-nowrap">
                        <Button
                            size="lg"
                            disabled={isDisabled}
                            onClick={handleSubmit}
                        >
                            {isLoading ? "Menyimpan..." : "Simpan Penjualan"}
                        </Button>
                    </ItemActions>
                </Item>
            </TransactionFooter>
        </Transaction>
    )
}
