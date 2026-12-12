"use client"

import { BarChart, CartesianGrid, XAxis, Bar } from "recharts"
import {
    Card,
    CardHeader,
    CardTitle,
    CardAction,
    CardContent,
} from "../ui/card"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "../ui/chart"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select"

const items = [
    {
        label: 2026,
        value: 2026,
    },
    {
        label: 2025,
        value: 2025,
    },
]

const salesYearly = [
    { month: "January", 2026: 186, 2025: 80 },
    { month: "February", 2026: 305, 2025: 200 },
    { month: "March", 2026: 237, 2025: 120 },
    { month: "April", 2026: 73, 2025: 190 },
    { month: "May", 2026: 209, 2025: 130 },
    { month: "June", 2026: 214, 2025: 140 },
]

const salesLastYearConfig = {
    2026: {
        label: "2026",
        color: "#2563eb",
    },
    2025: {
        label: "2025",
        color: "#60a5fa",
    },
} satisfies ChartConfig

export default function SalesChart() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Ringkasan Penjualan Bulanan</CardTitle>
                <CardAction>
                    <Select items={items} defaultValue={2026}>
                        <SelectTrigger aria-label="Ringkasan Penjualan Bulanan Tahun">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                {items.map((item) => (
                                    <SelectItem
                                        key={item.value}
                                        value={item.value}
                                    >
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </CardAction>
            </CardHeader>
            <CardContent className="flex-1  p-0">
                <ChartContainer
                    config={salesLastYearConfig}
                    className="md:min-h-80 w-full h-full"
                >
                    <BarChart accessibilityLayer data={salesYearly}>
                        <CartesianGrid vertical={false} />
                        {/* <YAxis /> */}
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                            tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <Bar
                            dataKey="2026"
                            fill="var(--color-2026)"
                            radius={4}
                        />
                        <Bar
                            dataKey="2025"
                            fill="var(--color-2025)"
                            radius={4}
                        />
                        <ChartTooltip content={<ChartTooltipContent />} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
