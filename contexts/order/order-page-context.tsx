"use client"

import { createContext, ReactNode, useContext, useState } from "react"

interface OrderPageContextProps {
    reloadRevision: number
    reloadPage: () => void
}

const OrderPageContext = createContext<OrderPageContextProps | undefined>(
    undefined
)

export function OrderPageProvider({ children }: { children: ReactNode }) {
    const [reloadRevision, setReloadRevision] = useState(0)

    const reloadPage = () => {
        setReloadRevision((prev) => prev + 1)
    }

    return (
        <OrderPageContext.Provider value={{ reloadRevision, reloadPage }}>
            {children}
        </OrderPageContext.Provider>
    )
}

export function useOrderPage() {
    const context = useContext(OrderPageContext)

    if (!context)
        throw new Error("useOrderPage must be used within OrderPageProvider")

    return context
}
