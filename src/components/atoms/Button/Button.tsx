import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonVariant = "primary" | "secondary" | "tertiary";

export type ButtonProps = PropsWithChildren<
    ButtonHTMLAttributes<HTMLButtonElement> & {
        variant?: ButtonVariant;
    }
>;

const Button = ({ type = "button", variant = "primary", children, ...props }: ButtonProps) => {
    return (
        <button type={type} className={`btn btn-${variant}`.trim()} {...props}>
            {children}
        </button>
    );
};

export default Button;