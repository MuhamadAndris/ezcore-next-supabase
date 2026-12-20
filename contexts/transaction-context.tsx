"use client"

import { useItem } from "@/hooks/item/use-item"
import { Item, ItemAction } from "@/types/cart"
import {
    createContext,
    Dispatch,
    ReactNode,
    SetStateAction,
    useCallback,
    useContext,
    useState,
} from "react"

interface TransactionContextProps {
    items: Item[]
    itemAction: ItemAction
    totalAmount: number
    totalQty: number
    totalItem: number
    isLoading: boolean
    isOpen: boolean
    focusSearchRequest: number
    date: Date
    file: File | undefined
    fileNo: string | undefined
    agent: User | undefined
    open: () => void
    close: () => void
    toggle: () => void
    setIsOpen: (open: boolean) => void
    setIsloading: (v: boolean) => void
    setItems: Dispatch<SetStateAction<Item[]>>
    setFile: (v: File | undefined) => void
    setFileNo: (v: string | undefined) => void
    setDate: (v: Date) => void
    setAgent: (v: User | undefined) => void
}

type User = {
    id: number
    name: string
}

const TransactionContext = createContext<TransactionContextProps | undefined>(
    undefined
)

export const TransactionProvider = ({ children }: { children: ReactNode }) => {
    const { items, itemAction, totalAmount, totalItem, totalQty, setItems } =
        useItem()

    const [date, setDate] = useState<Date>(new Date())
    const [file, setFile] = useState<File>()
    const [fileNo, setFileNo] = useState<string | undefined>()
    const [agent, setAgent] = useState<User | undefined>({
        id: 1,
        name: "default receiver",
    })

    const [isLoading, setIsloading] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [focusSearchRequest, setFocusSearchRequest] = useState(0)
    const open = useCallback(() => {
        setIsOpen(true)
        setFocusSearchRequest((request) => request + 1)
    }, [])
    const close = useCallback(() => setIsOpen(false), [])
    const toggle = useCallback(() => setIsOpen((prev) => !prev), [])

    return (
        <TransactionContext.Provider
            value={{
                items,
                itemAction,
                totalAmount,
                totalQty,
                totalItem,
                isLoading,
                isOpen,
                focusSearchRequest,

                date,
                agent,
                file,
                fileNo,
                setDate,
                setAgent,
                setFile,
                setFileNo,
                open,
                close,
                toggle,
                setIsOpen,
                setIsloading,
                setItems,
            }}
        >
            {children}
        </TransactionContext.Provider>
    )
}

export const useTransaction = () => {
    const context = useContext(TransactionContext)

    if (!context)
        throw new Error(
            "useTransaction must be used within a TransactionProvider."
        )

    return context
}
