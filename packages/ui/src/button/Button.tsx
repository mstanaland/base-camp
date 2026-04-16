import {
  Button as ButtonPrimitive,
  type ButtonProps as ButtonPrimitiveProps,
} from "@base-ui/react/button";
import { cva, cx } from "class-variance-authority";

import styles from "./Button.module.css";
import { Spinner } from "../spinner";

export interface ButtonProps extends ButtonPrimitiveProps {
  appearance?: "primary" | "secondary" | "outline" | "ghost" | "link" | "destructive";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const buttonVariants = cva(styles.Button, {
  variants: {
    appearance: {
      primary: `${styles.primary} ${styles.paddingInline}`,
      secondary: `${styles.secondary} ${styles.paddingInline}`,
      outline: `${styles.outline} ${styles.paddingInline}`,
      ghost: `${styles.ghost} ${styles.paddingInline}`,
      destructive: `${styles.destructive} ${styles.paddingInline}`,
      link: styles.link,
    },
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
      "icon-sm": styles.iconSm,
      "icon-md": styles.iconMd,
      "icon-lg": styles.iconLg,
    },
  },
  defaultVariants: {
    appearance: "primary",
    size: "md",
  },
});

export function Button({
  appearance,
  size,
  className,
  children,
  loading,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      focusableWhenDisabled={loading}
      disabled={loading || disabled}
      className={cx(buttonVariants({ appearance, size, className }))}
      {...props}
    >
      {loading ? <Spinner size={16} /> : null}
      <span className={styles.content}>{children}</span>
    </ButtonPrimitive>
  );
}
