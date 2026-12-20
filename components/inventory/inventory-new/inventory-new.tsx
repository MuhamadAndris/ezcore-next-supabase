"use client"

import { Button } from "@/components/ui/button"
import useInventory from "@/hooks/inventory/use-inventory"
import {
    Transaction,
    TransactionContent,
    TransactionFooter,
    TransactionHeader,
} from "@/components/template/transaction"
import AppHeader from "@/components/ui/app-header"
import { IconPlus } from "@tabler/icons-react"
import SelectDate from "@/components/orders/order-new/select-date"
import PickToNumber from "./pick-to-number"
import SelectUser from "@/components/orders/order-new/select-user"
import { ButtonGroup } from "@/components/ui/button-group"
import { cn } from "@/lib/utils"
import CartItem from "@/components/orders/order-new/cart-item"
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemTitle,
} from "@/components/ui/item"
import { formatNumber } from "@/lib/format"

const actions: {
    label: string
    value: "Return" | "Incoming"
}[] = [
    {
        value: "Incoming",
        label: "Datang Barang",
    },
    {
        value: "Return",
        label: "Retur",
    },
]

export default function InventoryNew() {
    const {
        items,
        itemAction,
        handleSubmit,
        reciver,
        setReciver,
        recivedDate,
        setReciptDate,
        suplier,
        setSuplier,
        toNumber,
        setToNumber,
        file,
        setFile,
        action,
        setAction,
        open,
        totalQty,
        totalItem,
        isLoading,
        isDisabled,
        isToNumberEmpty,
        isSuplierEmpty,
    } = useInventory()

    return (
        <Transaction>
            <TransactionHeader>
                <AppHeader
                    title={action === "Incoming" ? "Datang Barang" : "Retur"}
                />
            </TransactionHeader>
            <TransactionContent>
                <div>
                    <p className="text-muted-foreground mb-2">Aksi</p>
                    <ButtonGroup>
                        {actions.map((a) => (
                            <Button
                                key={a.value}
                                onClick={() => setAction(a.value)}
                                variant={
                                    a.value === action ? "default" : "secondary"
                                }
                            >
                                {a.label}
                            </Button>
                        ))}
                    </ButtonGroup>
                </div>

                {/* Information basic */}
                <div>
                    <p className="text-muted-foreground mb-2">Infomasi Dasar</p>
                    <div className="space-y-2">
                        {/* date */}
                        <SelectDate
                            value={recivedDate}
                            onValueChange={setReciptDate}
                        />

                        <div>
                            <PickToNumber
                                variant="default"
                                to={toNumber}
                                onToChage={setToNumber}
                                img={file}
                                onImgChange={setFile}
                                className={cn(
                                    isToNumberEmpty && "border-destructive/40"
                                )}
                            />
                            {isToNumberEmpty && (
                                <p className="text-xs text-destructive">
                                    harap masukan nomor surat *
                                </p>
                            )}
                        </div>

                        {/* suplider */}
                        <div>
                            <SelectUser
                                value={suplier}
                                onValueChange={setSuplier}
                                storeId={1}
                                className={cn(
                                    isSuplierEmpty && "border-destructive/40"
                                )}
                                label={
                                    action === "Incoming"
                                        ? "Pengirim/Expedisi"
                                        : "Expedisi"
                                }
                            />
                            {isSuplierEmpty && (
                                <p className="text-xs text-destructive">
                                    harap pilih ekspedisi *
                                </p>
                            )}
                        </div>

                        {/* reciver */}
                        <SelectUser
                            value={reciver}
                            onValueChange={setReciver}
                            storeId={1}
                            label={
                                action === "Incoming"
                                    ? "Penerima/SA"
                                    : "Diproses oleh SA"
                            }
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
                        <ItemDescription>{totalItem} item</ItemDescription>
                        <ItemTitle>
                            <span className="font-semibold text-2xl">
                                {formatNumber(totalQty)}
                            </span>
                            PCS
                        </ItemTitle>
                    </ItemContent>
                    <ItemActions className="flex-nowrap">
                        {action === "Incoming" && (
                            <Button
                                size="lg"
                                disabled={isDisabled}
                                onClick={handleSubmit}
                            >
                                {isLoading
                                    ? "Menyimpan..."
                                    : "Simpan Barang Masuk"}
                            </Button>
                        )}

                        {action === "Return" && (
                            <Button size="lg" disabled={isDisabled}>
                                {isLoading ? "Menyimpan..." : "Simpan Retur"}
                            </Button>
                        )}
                    </ItemActions>
                </Item>
            </TransactionFooter>
        </Transaction>
    )
}
