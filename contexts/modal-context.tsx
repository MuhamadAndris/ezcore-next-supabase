"use client"

import { Dialog } from "@/components/ui/dialog"
import { createContext, ReactNode, useContext, useState } from "react"

interface ModalProps {
    openModal: (content: ReactNode) => void
    closeModal: () => void
}

const ModalContext = createContext<ModalProps | undefined>(undefined)

export const ModalProvider = ({ children }: { children: ReactNode }) => {
    const [open, setOpen] = useState(false)
    const [content, setContent] = useState<ReactNode>(null)

    const openModal = (content: ReactNode) => {
        setContent(content)
        setOpen(true)
    }

    const closeModal = () => {
        setOpen(false)
    }

    return (
        <ModalContext.Provider value={{ openModal, closeModal }}>
            <Dialog open={open} onOpenChange={setOpen}>
                {content}
            </Dialog>
            {children}
        </ModalContext.Provider>
    )
}

export const useModal = () => {
    const context = useContext(ModalContext)

    if (!context) throw new Error("useModal must be used within ModalProvider")

    return context
}
