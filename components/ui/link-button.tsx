import { cn } from "@/lib/utils"
import Link from "next/link"
import React from "react"
import { buttonVariants } from "./button"
import type { VariantProps } from "class-variance-authority"

type LinkButtonProps = React.ComponentProps<typeof Link> &
    VariantProps<typeof buttonVariants>

export default function LinkButton({
    children,
    href,
    className,
    variant,
    size,
    ...props
}: LinkButtonProps) {
    return (
        <Link
            href={href}
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        >
            {children}
        </Link>
    )
}
