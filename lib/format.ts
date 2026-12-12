import { id } from "date-fns/locale"
import { formatInTimeZone } from "date-fns-tz"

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
    return formatInTimeZone(
        date,
        "Asia/Jakarta",
        newFormat,
        { locale: id }
    )
}
