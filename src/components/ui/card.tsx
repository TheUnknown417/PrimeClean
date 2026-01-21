
import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "rounded-3xl border border-slate-100 bg-white text-slate-950 shadow-sm shadow-slate-200/50 hover:shadow-md transition-shadow duration-300",
            className
        )}
        {...props}
    />
))
Card.displayName = "Card"

export { Card }
