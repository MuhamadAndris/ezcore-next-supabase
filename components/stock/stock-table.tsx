import React from "react"
import { Table, TableBody, TableHead, TableHeader, TableRow } from "../ui/table"
import { Card, CardContent, CardHeader } from "../ui/card"
import StockRow from "./stock-row"

export default function StockTable({ ...props }: React.ComponentProps<"div">) {
    return (
        <Card {...props}>
            <CardHeader>Daftar Produk</CardHeader>
            <CardContent className="p-0">
                <Table>
                    <TableHeader className="bg-muted">
                        <TableRow>
                            <TableHead>Produk</TableHead>
                            <TableHead className="w-0 text-center">
                                Stok
                            </TableHead>
                            <TableHead className="w-0 text-center">
                                Minimum
                            </TableHead>
                            <TableHead className="w-0 text-center">
                                Status
                            </TableHead>
                            <TableHead className="w-0 text-center">
                                Aksi
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <StockRow />
                        <StockRow />
                        <StockRow />
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
