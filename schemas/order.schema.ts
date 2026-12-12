import z from "zod"
import { userSchema } from "./user.schema"
import { productSchema } from "./product.schema"

export const orderBaseSchema = z.object({
    id: z.number().int().nonnegative(),
    saleByUserId: z.number().int().nonnegative(),
    paymentProof: z.string().nullable(),
    totalQty: z.number().int().nonnegative(),
    totalAmount: z.number().int().nonnegative(),
    createdAt: z.string(),
    purchasedAt: z.string(),
})

export const orderBaseItem = z
    .object({
        id: z.number().int().nonnegative(),
        qty: z.number().int().nonnegative(),
        orderId: orderBaseSchema.shape.id,
        productId: productSchema.shape.id,
    })
    .extend(productSchema.omit({ id: true }).shape)

export const orderSchema = orderBaseSchema
    .omit({
        saleByUserId: true,
        createdAt: true,
    })
    .extend({
        users: userSchema.pick({ id: true, name: true }),
    })
    .extend({
        orderItems: z.array(
            orderBaseItem.pick({
                productId: true,
                name: true,
                color: true,
                size: true,
                normalPrice: true,
                qty: true,
            })
        ),
    })

export const insertOrderSchema = z.object({
    purchasedAt: z.date()
}).extend(
    orderBaseSchema.pick({
        saleByUserId: true,
        totalQty: true,
        totalAmount: true,
    }).shape)

export const insertOrderItemSchema = orderBaseItem.omit({
    id: true,
    orderId: true,
})

export type OrderBase = z.infer<typeof orderBaseSchema>
export type Order = z.infer<typeof orderSchema>
export type OrderBaseItem = z.infer<typeof orderBaseItem>
export type OrderItem = Order["orderItems"][0]
export type InsertOrder = z.infer<typeof insertOrderSchema>
export type InsertOrderItem = z.infer<typeof insertOrderItemSchema>
