import { useTransaction } from "@/contexts/transaction-context"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import dynamic from "next/dynamic"
import { ReactNode, useEffect, useRef } from "react"
import React from "react"

const SearchProductDialog = dynamic(
    () => import("@/components/products/search/search-product-dialog")
)

const Transaction = ({ children }: { children: ReactNode }) => {
    const childrenArray = React.Children.toArray(children)

    const header = childrenArray.find(
        (child) =>
            React.isValidElement(child) && child.type === TransactionHeader
    )

    const content = childrenArray.find(
        (child) =>
            React.isValidElement(child) && child.type === TransactionContent
    )

    const footer = childrenArray.find(
        (child) =>
            React.isValidElement(child) && child.type === TransactionFooter
    )

    return (
        <div className="flex-1 min-h-0 min-w-0 max-h-dvh w-full grid grid-rows-[auto_minmax(0,1fr)] md:grid-rows-1 md:grid-cols-[minmax(0,1fr)_auto]">
            {header}

            {content &&
                React.cloneElement(
                    content as React.ReactElement<{
                        children: ReactNode
                        footer?: ReactNode
                    }>,
                    { footer }
                )}
        </div>
    )
}

const TransactionHeader = ({ children }: { children: ReactNode }) => {
    const isMobile = useIsMobile()
    const { isOpen, setIsOpen, itemAction, focusSearchRequest } =
        useTransaction()
    const searchInputRef = useRef<HTMLInputElement | null>(null)

    useEffect(() => {
        if (focusSearchRequest === 0) return

        const frame = window.requestAnimationFrame(() => {
            searchInputRef.current?.focus()
        })

        return () => window.cancelAnimationFrame(frame)
    }, [focusSearchRequest])

    return (
        <div
            className={cn(
                "relative",
                isOpen ? "overflow-y-hidden" : "overflow-y-auto "
            )}
        >
            {/* Header */}
            {children}

            {/* Search dialog */}
            <SearchProductDialog
                className={cn(!isOpen && "hidden md:flex")}
                open={isMobile ? isOpen : true}
                onOpenChange={setIsOpen}
                onSelect={itemAction.addItem}
                inputRef={searchInputRef}
            />
        </div>
    )
}

const TransactionContent = ({
    children,
    footer,
    className,
}: {
    children: ReactNode
    footer?: ReactNode
    className?: ReactNode
}) => {
    return (
        <div className={cn("w-full min-h-0 md:w-90 lg:w-120", className)}>
            <div className="h-full min-h-0 flex flex-col md:bg-popover border-border border-l">
                <div className="flex-1 min-h-0 overflow-y-auto py-2 px-4 space-y-5">
                    {children}
                </div>

                {footer}
            </div>
        </div>
    )
}

const TransactionFooter = ({ children }: { children: ReactNode }) => {
    return <div className="z-50 shrink-0 bg-popover border-t">{children}</div>
}

export { Transaction, TransactionContent, TransactionHeader, TransactionFooter }
