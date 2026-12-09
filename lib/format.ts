import { id } from "date-fns/locale"
import { format } from "date-fns"

export function formatNumber(value: number): string {
    return value.toLocaleString("id-ID")
}

export function parseNumber(value: string): number {
    return Number(value.replace(/\./g, ""))
}

export function formatDate(
    date: Date | string,
    newFormat: string = "PPP"
): string {
    return format(new Date(date), newFormat, {
        locale: id,
    })
}
