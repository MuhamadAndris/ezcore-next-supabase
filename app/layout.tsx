import type { Metadata } from "next"
import { Geist_Mono, Hanken_Grotesk } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"
import { ThemeProvider } from "next-themes"
import { Toaster } from "@/components/ui/toast"
import { FullscreenProvider } from "@/contexts/fullscreen-context"

const hankenGrotesk = Hanken_Grotesk({
    subsets: ["latin"],
    variable: "--font-sans",
})

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
})

export const metadata: Metadata = {
    title: {
        default: "Ezcore",
        template: "%s | EzCore",
    },
    description: "Retail Management System",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={cn(
                "h-full",
                "antialiased",
                hankenGrotesk.variable,
                geistMono.variable,
                "font-sans"
            )}
        >
            <body>
                <main className="h-dvh flex flex-col">
                    <ThemeProvider
                        attribute="class"
                        defaultTheme="system"
                        enableSystem
                        disableTransitionOnChange
                    >
                        <FullscreenProvider>
                            {children}
                            <Toaster />
                        </FullscreenProvider>
                    </ThemeProvider>
                </main>
            </body>
        </html>
    )
}
