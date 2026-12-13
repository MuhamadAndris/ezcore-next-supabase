"use client"

import { Badge } from "../ui/badge"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { IconDots } from "@tabler/icons-react"
import { Button } from "../ui/button"
import { memo, useState } from "react"
import { TableRow, TableCell } from "../ui/table"

const StockRow = memo(() => {
    const [open, setOpen] = useState(false)
    return (
        <TableRow
            className="hover:bg-muted/90 dark:hover:bg-muted/50"
            onClick={() => setOpen(true)}
        >
            <TableCell>Produk A</TableCell>
            <TableCell className="text-center">48</TableCell>
            <TableCell className="text-center">10</TableCell>
            <TableCell className="text-center">
                <Badge variant="destructive">Habis</Badge>
            </TableCell>
            <TableCell>
                <DropdownMenu open={open} onOpenChange={setOpen}>
                    <DropdownMenuTrigger
                        render={
                            <Button variant="ghost" size="icon">
                                <IconDots />
                            </Button>
                        }
                    />
                    <DropdownMenuContent>
                        <DropdownMenuItem>Datang Brang</DropdownMenuItem>
                        <DropdownMenuItem>Return</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </TableCell>
        </TableRow>
    )
})

StockRow.displayName = "Stock Row"

export default StockRow
