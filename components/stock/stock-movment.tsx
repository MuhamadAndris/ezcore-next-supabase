import { memo } from "react"
import { Badge } from "../ui/badge"
import {
    Card,
    CardAction,
    CardContent,
    CardHeader,
    CardTitle,
} from "../ui/card"
import {
    Item,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "../ui/item"

const StockMovment = memo(() => {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Riwayat pergerakan Desember 2026</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-x-2 space-y-2">
                    <Badge>Semua</Badge>
                    <Badge variant="outline">Penjualan</Badge>
                    <Badge variant="outline">Barang Masuk</Badge>
                    <Badge variant="outline">Barang Keluar</Badge>
                </div>
                <div className="divide-y!">
                    <MovmentRow />
                    <MovmentRow />
                    <MovmentRow />
                </div>
            </CardContent>
        </Card>
    )
})

const MovmentRow = memo(() => {
    return (
        <Item className="dark:hover:bg-muted/70 hover:bg-muted/90 rounded-none border-border border-0">
            <ItemMedia variant="image">1</ItemMedia>
            <ItemContent>
                <ItemTitle>Produk A</ItemTitle>
                <ItemDescription>Barang masuk</ItemDescription>
            </ItemContent>
            <CardAction>+20</CardAction>
        </Item>
    )
})

MovmentRow.displayName = "MovmentRow"
StockMovment.displayName = "StockMovment"

export default StockMovment
