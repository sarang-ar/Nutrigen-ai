import * as React from "react"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface AuthCardProps extends React.ComponentProps<typeof Card> {
    title: string
    description?: string
    footer?: React.ReactNode
    children: React.ReactNode
}

export function AuthCard({
    title,
    description,
    footer,
    children,
    className,
    ...props
}: AuthCardProps) {
    return (
        <Card className={cn("w-full max-w-md mx-auto shadow-lg", className)} {...props}>
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {title}
                </CardTitle>
                {description && (
                    <CardDescription className="text-center">
                        {description}
                    </CardDescription>
                )}
            </CardHeader>
            <CardContent>{children}</CardContent>
            {footer && <CardFooter className="flex justify-center">{footer}</CardFooter>}
        </Card>
    )
}
