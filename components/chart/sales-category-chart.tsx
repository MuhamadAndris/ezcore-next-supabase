"use client"

import { PieChart, Pie, Label } from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "../ui/chart"
import { Separator } from "../ui/separator"

const chartData = [
    { brand: "LOJEL", sales: 50000000, fill: "var(--color-LOJEL)" },
    { brand: "AT", sales: 40000000, fill: "var(--color-AT)" },
]

const chartConfig = {
    LOJEL: {
        label: "LOJEL",
        color: "var(--chart-1)",
    },
    AT: {
        label: "American Tourister",
        color: "var(--chart-2)",
    },
} satisfies ChartConfig

export default function SalesCategoryChart() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Sales Per-Category</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center p-0">
                <ChartContainer
                    config={chartConfig}
                    className="mx-auto aspect-square max-h-62.5 w-full"
                >
                    <PieChart>
                        <Pie
                            data={chartData}
                            dataKey="sales"
                            nameKey="brand"
                            innerRadius={65}
                            outerRadius={100}
                            paddingAngle={1}
                        >
                            <Label
                                content={({ viewBox }) => {
                                    if (
                                        viewBox &&
                                        "cx" in viewBox &&
                                        "cy" in viewBox
                                    ) {
                                        return (
                                            <text
                                                x={viewBox.cx}
                                                y={viewBox.cy}
                                                textAnchor="middle"
                                                dominantBaseline="middle"
                                            >
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={viewBox.cy - 8}
                                                    className="fill-foreground text-xl font-bold"
                                                >
                                                    Rp90 Jt
                                                </tspan>
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={viewBox.cy + 16}
                                                    className="fill-muted-foreground text-xs"
                                                >
                                                    Total Penjualan
                                                </tspan>
                                            </text>
                                        )
                                    }
                                }}
                            />
                        </Pie>
                        <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                </ChartContainer>
            </CardContent>

            <Separator />

            {/* Informasi tambahan */}
            <CardContent className="space-y-4 p-5">
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">
                        Total Transaksi
                    </span>
                    <span className="font-semibold">125</span>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">
                        Rata-rata Penjualan
                    </span>
                    <span className="font-semibold">Rp720 Rb</span>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">
                        Brand Terlaris
                    </span>
                    <span className="font-semibold">LOJEL</span>
                </div>
            </CardContent>
        </Card>
    )
}
