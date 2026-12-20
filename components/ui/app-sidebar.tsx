"use client"

import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarTrigger,
    useSidebar,
} from "@/components/ui/sidebar"
import {
    IconBackpack,
    IconBriefcase,
    IconBriefcaseFilled,
    IconCategory,
    IconCategoryFilled,
    IconPackageExport,
    IconPackageImport,
    IconShoppingCart,
    IconShoppingCartFilled,
} from "@tabler/icons-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export const items = [
    {
        title: "Dashboard",
        label: "Halaman Dashboard",
        url: "/",
        icon: IconCategory,
        iconFilled: IconCategoryFilled,
    },
    {
        title: "Orders",
        label: "Halaman Order",
        url: "/orders",
        icon: IconShoppingCart,
        iconFilled: IconShoppingCartFilled,
    },
    {
        title: "Products",
        label: "Halaman produk",
        url: "/products",
        icon: IconBriefcase,
        iconFilled: IconBriefcaseFilled,
    },
    {
        title: "Stok",
        label: "Halaman Stok produk",
        url: "/stock",
        icon: IconBackpack,
        iconFilled: IconBackpack,
    },
    {
        title: "Datang Barang",
        label: "Halaman datang barang",
        url: "/incoming",
        icon: IconPackageImport,
        iconFilled: IconPackageImport,
    },
    {
        title: "Return",
        label: "Halaman return",
        url: "/return",
        icon: IconPackageExport,
        iconFilled: IconPackageExport,
    },
]

export function AppSidebar() {
    const { open } = useSidebar()
    const pathName = usePathname()

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <div className="flex justify-between">
                    {open && <h1>EzCore</h1>}
                    <SidebarTrigger />
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {items.map((item) => {
                        const isActive =
                            item.url.split("/").at(-1) ===
                            pathName.split("/").at(-1)
                        return (
                            <SidebarMenuItem
                                key={item.title}
                                className="flex justify-center"
                            >
                                <SidebarMenuButton
                                    render={
                                        <Link
                                            aria-label={item.label}
                                            href={item.url}
                                            prefetch={
                                                item.title === "Products"
                                                    ? true
                                                    : "auto"
                                            }
                                        />
                                    }
                                    isActive={isActive}
                                >
                                    {isActive ? (
                                        <item.iconFilled />
                                    ) : (
                                        <item.icon />
                                    )}
                                    <span>{item.title}</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        )
                    })}
                </SidebarMenu>
            </SidebarContent>
        </Sidebar>
    )
}
