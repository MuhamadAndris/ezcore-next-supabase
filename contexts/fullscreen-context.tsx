"use client"

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react"

type FullscreenContextType = {
    isFullscreen: boolean
    toggle: () => Promise<void>
}

const FullscreenContext = createContext<FullscreenContextType | null>(null)

export function FullscreenProvider({ children }: { children: ReactNode }) {
    const [isFullscreen, setIsFullscreen] = useState(false)

    useEffect(() => {
        const handleChange = () => {
            setIsFullscreen(!!document.fullscreenElement)
        }

        document.addEventListener("fullscreenchange", handleChange)

        return () => {
            document.removeEventListener("fullscreenchange", handleChange)
        }
    }, [])

    const toggle = async () => {
        if (document.fullscreenElement) {
            await document.exitFullscreen()
        } else {
            await document.documentElement.requestFullscreen()
        }
    }

    return (
        <FullscreenContext.Provider value={{ isFullscreen, toggle }}>
            {children}
        </FullscreenContext.Provider>
    )
}

export function useFullscreen() {
    const context = useContext(FullscreenContext)

    if (!context) {
        throw new Error("useFullscreen must be used within FullscreenProvider")
    }

    return context
}
