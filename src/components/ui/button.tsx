
import * as React from "react"
import { cn } from "@/lib/utils"
// I will not use cva/radix-slot to keep it dependency-light unless requested, but "production ready" usually implies robustness.
// Let's stick to standard React props with `cn`.

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    fullWidth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", fullWidth, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
                    {
                        // Variants
                        "bg-primary text-primary-foreground hover:bg-teal-800 shadow-md shadow-teal-900/10": variant === "primary",
                        "bg-secondary text-secondary-foreground hover:bg-teal-200": variant === "secondary",
                        "border-2 border-slate-200 bg-transparent hover:bg-slate-50 text-slate-700": variant === "outline",
                        "hover:bg-slate-100 text-slate-600 hover:text-slate-900": variant === "ghost",

                        // Sizes
                        "h-9 px-4 text-sm": size === "sm",
                        "h-12 px-6 text-base": size === "md", // Standard pill size
                        "h-14 px-8 text-lg": size === "lg",

                        // Width
                        "w-full": fullWidth,
                    },
                    className
                )}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
