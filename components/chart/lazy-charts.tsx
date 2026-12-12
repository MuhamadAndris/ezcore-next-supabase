"use client"

import dynamic from "next/dynamic"

export const LazySalesChart = dynamic(
    () => import("@/components/chart/sales-chart"),
    {
        loading: () => <p>Memuat chart...</p>,
    }
)

export const LazySalesCategoryChart = dynamic(
    () => import("@/components/chart/sales-category-chart"),
    {
        loading: () => <p>Memuat chart...</p>,
    }
)
