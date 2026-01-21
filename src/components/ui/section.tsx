
import * as React from "react"
import { cn } from "@/lib/utils"

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    container?: boolean;
    background?: "white" | "muted" | "brand";
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
    ({ className, container = true, background = "white", children, ...props }, ref) => (
        <section
            ref={ref}
            className={cn(
                "py-16 md:py-24", // Generous vertical spacing
                {
                    "bg-white": background === "white",
                    "bg-slate-50": background === "muted",
                    "bg-primary text-white": background === "brand",
                },
                className
            )}
            {...props}
        >
            {container ? (
                <div className="container mx-auto px-4 md:px-6">
                    {children}
                </div>
            ) : (
                children
            )}
        </section>
    )
)
Section.displayName = "Section"

export { Section }
