import Text from "./text"
import {cva, type VariantProps, cx} from "class-variance-authority"
import React from "react";
import Skeleton from "./skeleton";

export const BadgeVariants = cva(`inline-flex items-center justify-center rounded-full`, {
    variants: {
        variant:{
            none: "",
            primary: "bg-green-light",
            secondary: "bg-pink-light"
        },
        size: {
            sm:"py-0.5 px-2"
        }
    },
        defaultVariants:{
            variant: "primary",
            size: "sm"
        }
});

export const BadgeTextVariants = cva("", {
    variants:{
        variant: {
            none: "",
            primary: "text-green-dark",
            secondary: "text-pink-dark"
        }
    },
    defaultVariants: {
        variant: "primary"
    }
})

export const badgeSkeletonVariants = cva("", {
    variants:{
        size: {
            sm: "w-6 h-6"
        }
    },
    defaultVariants: {
        size: "sm"
    }
})

interface BadgeProps extends React.ComponentProps<"div">, 
    VariantProps<typeof BadgeVariants>{
        loading?: boolean
    }

export default function Badge({
    variant,
    size,
    className,
    loading,
    children,
    ...props
}: BadgeProps){
    if(loading){
        return (
        <Skeleton
            rounded="full"
            className={cx(
                BadgeVariants({variant}),
                badgeSkeletonVariants({size})
            )}
        />
        )
    }

    return (
    <div className={BadgeVariants({variant, size, className})} {...props}>
        <Text variant="body-sm-bold" className={BadgeTextVariants({variant})}>
            {children}
        </Text>
    </div>
    )
}