import { ButtonHTMLAttributes } from "react";

type Props = {
  isLoading?: boolean;
  variant?: "primary" | "outline";
} & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({
  className,
  isLoading,
  variant = "primary",
  children,
  disabled,
  ...props
}: Props) => {
  const baseStyles = `
    px-4 py-2 
    rounded-md font-medium
    disabled:opacity-50 disabled:cursor-not-allowed
    transition-colors cursor-pointer
    ${className || ""}
  `;

  const variantStyles =
    variant === "primary"
      ? "bg-blue-600 text-white hover:bg-blue-700"
      : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700";

  return (
    <button
      className={`${baseStyles} ${variantStyles}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="inline-block mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </button>
  );
};
