import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemFooter,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item"
import { cn, devLog, generateInitial } from "@/lib/utils"

import { formatNumber, parseNumber } from "@/lib/format"
import { IconEdit, IconMinus, IconPlus, IconTrash } from "@tabler/icons-react"
import { memo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Product } from "@/schemas/product.schema"
import { ButtonGroup } from "@/components/ui/button-group"
import {
    Popover,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger,
} from "@/components/ui/popover"
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group"

type Item = {
    product: Product
    qty: number
}

type CartAction = {
    deleteItem: (id: number) => void
    reduceQty: (id: number) => void
    addQty: (id: number) => void
    editPrice: (id: number, newPrice: number) => void
}

type ProductItemProps = React.ComponentProps<typeof Item> & {
    item: Item
    cartActions?: CartAction
}

const CartItem = memo(
    ({ className, item, cartActions, ...props }: ProductItemProps) => {
        const product = item.product
        const qty = item.qty
        const subTotal = product.normalPrice * qty

        devLog("r cart item")
        const desc = [product.name, product.color, product.size]
            .filter(Boolean)
            .join(" ")

        const initial = generateInitial(product.name)

        const [value, setValue] = useState<string>("")

        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const v = e.target.value.trim()

            if (v === "") {
                setValue("")
                return
            }

            const parsed = parseNumber(v)

            if (!Number.isFinite(parsed)) return

            setValue(formatNumber(parsed))
        }

        const handleEdit = () => {
            cartActions?.editPrice(product.id, parseNumber(value))
            setOpen(false)
        }

        const [open, setOpen] = useState(false)

        return (
            <Item
                {...props}
                className={cn("bg-popover border-border", className)}
            >
                <ItemMedia variant="image">
                    <span className="p-2 w-full aspect-square text-center bg-gray-200/20 dark:bg-muted border rounded-sm border-border">
                        {initial}
                    </span>
                </ItemMedia>
                <ItemContent className="gap-0 self-start">
                    <ItemTitle>{desc}</ItemTitle>
                    <ItemDescription>
                        Rp {formatNumber(product.normalPrice)} / pcs
                    </ItemDescription>
                </ItemContent>
                <ItemActions className="gap-0 self-start">
                    <Popover
                        open={open}
                        onOpenChange={(v) => {
                            setOpen(v)
                            setValue("")
                        }}
                    >
                        <PopoverTrigger
                            render={
                                <Button variant="ghost" size="icon">
                                    <IconEdit />
                                </Button>
                            }
                        />
                        <PopoverContent align="end">
                            <PopoverHeader>
                                <PopoverTitle>Ubah harga</PopoverTitle>
                                <PopoverDescription>
                                    Harga normal:{" "}
                                    {formatNumber(product.normalPrice)}
                                </PopoverDescription>
                            </PopoverHeader>
                            <InputGroup>
                                <InputGroupInput
                                    autoFocus
                                    inputMode="numeric"
                                    placeholder="Masukan harga"
                                    value={value}
                                    onChange={handleChange}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") handleEdit()
                                    }}
                                />
                                <InputGroupAddon>Rp</InputGroupAddon>
                            </InputGroup>
                            <div className="flex justify-end gap-2">
                                <Button
                                    variant="outline"
                                    onClick={() => setOpen(false)}
                                >
                                    Batal
                                </Button>
                                <Button onClick={handleEdit}>Simpan</Button>
                            </div>
                        </PopoverContent>
                    </Popover>
                    <Button
                        onClick={() => cartActions?.deleteItem(product.id)}
                        variant="destructive"
                        size="icon"
                        className="bg-transparent! hover:bg-transparent!"
                    >
                        <IconTrash />
                    </Button>
                </ItemActions>
                <ItemFooter className="">
                    <ButtonGroup className="gap-2 items-center">
                        <Button
                            variant="ghost"
                            onClick={() => cartActions?.reduceQty(product.id)}
                        >
                            <IconMinus />
                        </Button>
                        <span>{formatNumber(qty)}</span>
                        <Button
                            variant="ghost"
                            onClick={() => cartActions?.addQty(product.id)}
                        >
                            <IconPlus />
                        </Button>
                    </ButtonGroup>
                    <div>
                        <p className="text-xs text-muted-foreground text-right">
                            Subtotal
                        </p>
                        <p>Rp{formatNumber(subTotal)}</p>
                    </div>
                </ItemFooter>
            </Item>
        )
    }
)

CartItem.displayName = "CartItem-casier"

export default CartItem
