import { useCallback, useEffect, useState } from "react"

export default function useFullscreen() {
    const [isFullscreen, setIsFullscreen] = useState(false)

    useEffect(() => {
        const onChange = () => setIsFullscreen(!!document.fullscreenElement)
        document.addEventListener("fullscreenchange", onChange)
        return () => document.removeEventListener("fullscreenchange", onChange)
    }, [])

    const toggle = useCallback(async () => {
        try {
            if (document.fullscreenElement) await document.exitFullscreen()
            else await document.documentElement.requestFullscreen()
        } catch (err) {
            console.error(err)
        }
    }, [])

    return { isFullscreen, toggle }
}
