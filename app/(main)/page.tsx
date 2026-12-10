"use client"

import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Progress,
    ProgressLabel,
    ProgressValue,
} from "@/components/ui/progress"

import {
    IconPlus,
    IconTrendingUp,
    IconUserSquareRounded,
    IconWallet,
} from "@tabler/icons-react"
import { Separator } from "@/components/ui/separator"
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item"
import LinkButton from "@/components/ui/link-button"
import dynamic from "next/dynamic"

const SalesChart = dynamic(() => import("@/components/chart/sales-chart"), {
    loading: () => <p>Memuat chart...</p>,
})

const SalesCategoryChart = dynamic(
    () => import("@/components/chart/sales-category-chart"),
    {
        loading: () => <p>Memuat chart...</p>,
    }
)

export default function OrderDashbordPage() {
    return (
        <div className="w-full lg:container mx-auto p-2 md:p-4 space-y-4 overflow-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="font-semibold text-2xl md:text-3xl">
                        {" "}
                        Sales Overview
                    </CardTitle>
                    <CardDescription>
                        Lacak performa toko dan kesehatan inventaris Anda
                    </CardDescription>
                    <CardAction>
                        <LinkButton href="/orders/new">Order Baru</LinkButton>
                    </CardAction>
                </CardHeader>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(400px,1fr)_1fr] gap-4">
                {/* MTD */}
                <Card>
                    <CardHeader>
                        <CardTitle>TOTAL OMSET (MTD)</CardTitle>
                        <CardAction className="bg-primary/10 text-primary p-2 rounded-xl">
                            <IconWallet />
                        </CardAction>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <Progress value={80}>
                            <ProgressLabel>
                                <h3 className="font-semibold text-2xl">
                                    Rp. 900.000
                                </h3>
                            </ProgressLabel>
                            <ProgressValue />
                        </Progress>
                        <CardDescription className="text-green-700 flex gap-1 mt-2">
                            <IconTrendingUp size={18} />
                            <p>+12.5% vs bulan lalu</p>
                        </CardDescription>
                    </CardContent>
                    <CardFooter className="grid grid-cols-4">
                        <span>
                            <p className="text-muted-foreground">ATV</p>
                            <p className="text-md font-semibold">18.5 jt</p>
                        </span>
                        <span>
                            <p className="text-muted-foreground">UPT</p>
                            <p className="text-md font-semibold">2.4 unit</p>
                        </span>
                        <span>
                            <p className="text-muted-foreground">CR</p>
                            <p className="text-md font-semibold">20%</p>
                        </span>
                        <span>
                            <p className="text-muted-foreground">ESTIMASI</p>
                            <p className="text-md font-semibold">130 jt</p>
                        </span>
                    </CardFooter>
                </Card>

                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Performa Brand</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Item>
                                <ItemContent>
                                    <ItemTitle>LOJEL</ItemTitle>
                                    <ItemDescription>25 unit</ItemDescription>
                                </ItemContent>
                                <ItemActions>Rp. 125.000</ItemActions>
                            </Item>
                            <Separator />
                            <Item>
                                <ItemContent>
                                    <ItemTitle>BAGASI</ItemTitle>
                                    <ItemDescription>25 unit</ItemDescription>
                                </ItemContent>
                                <ItemActions>Rp. 125.000</ItemActions>
                            </Item>
                        </CardContent>
                    </Card>

                    {/* Sales per SA */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Performa SA</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Item>
                                <ItemMedia>
                                    <IconUserSquareRounded className="w-full h-full" />
                                </ItemMedia>
                                <ItemContent>
                                    <ItemTitle>ANDRIS</ItemTitle>
                                    <ItemDescription>25 unit</ItemDescription>
                                </ItemContent>
                                <ItemActions>Rp. 125.000</ItemActions>
                            </Item>
                            <Separator />
                            <Item>
                                <ItemMedia>
                                    <IconUserSquareRounded className="w-full h-full" />
                                </ItemMedia>
                                <ItemContent>
                                    <ItemTitle>RIJAL</ItemTitle>
                                    <ItemDescription>25 unit</ItemDescription>
                                </ItemContent>
                                <ItemActions>Rp. 125.000</ItemActions>
                            </Item>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(400px,1fr)_1fr] gap-4">
                {/* Sales Yearly */}
                <SalesChart />

                <div className="grid gap-4 md:grid-cols-2">
                    {/* Sales per category */}
                    <SalesCategoryChart />

                    {/* Top 5 Sales */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Top 5 Produk Terlaris</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Item>
                                <ItemMedia>1</ItemMedia>
                                <ItemContent>
                                    <ItemTitle>VOJA</ItemTitle>
                                    <ItemDescription>25 unit</ItemDescription>
                                </ItemContent>
                                <ItemActions>Rp. 125.000</ItemActions>
                            </Item>
                            <Separator />
                            <Item>
                                <ItemMedia>2</ItemMedia>
                                <ItemContent>
                                    <ItemTitle>VOJA</ItemTitle>
                                    <ItemDescription>25 unit</ItemDescription>
                                </ItemContent>
                                <ItemActions>Rp. 125.000</ItemActions>
                            </Item>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <Card className="gap-0">
                <CardHeader className="border-b">
                    <CardTitle>Riwayat Transaksi</CardTitle>
                    <CardAction>
                        <LinkButton
                            href="/orders/new"
                            size="icon"
                            aria-label="Buat order"
                        >
                            <IconPlus />
                        </LinkButton>
                    </CardAction>
                </CardHeader>

                <CardFooter>
                    <LinkButton
                        href="/orders"
                        className="ml-auto"
                        variant="outline"
                        aria-label="Tampilkan daftar prdouk lebih banyak"
                    >
                        Tampilkan lebih banyak
                    </LinkButton>
                </CardFooter>
            </Card>
        </div>
    )
}
