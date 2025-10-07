import type { FormEvent } from "react";
import { Button, Input } from "../../atoms";

type EmailSignupProps = {
    showError: boolean;
    errorMessage: string;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
    onInput: () => void;
    errorIcon: string;
    buttonLabel?: string;
    className?: string;
};

const EmailSignup = ({
    showError,
    errorMessage,
    onSubmit,
    onInput,
    errorIcon,
    buttonLabel = "Contact us",
    className = "",
}: EmailSignupProps) => {
    const mergedClassName = showError
        ? `${className} has-error`.trim()
        : className.trim();

    return (
        <form className={mergedClassName} noValidate onSubmit={onSubmit}>
            <div className="footer-input-field">
                <label className="sr-only" htmlFor="email">
                    Email address
                </label>
                <div className="footer-input-control">
                    <Input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Enter your email address"
                        aria-invalid={showError}
                        aria-describedby="email-error"
                        onInput={onInput}
                    />
                    <img src={errorIcon} alt="" className="footer-input-icon" aria-hidden="true" />
                </div>
                <span
                    className="footer-error-message"
                    id="email-error"
                    role="alert"
                    aria-hidden={!showError}
                >
                    {errorMessage}
                </span>
            </div>
            <Button type="submit" variant="secondary">
                {buttonLabel}
            </Button>
        </form>
    );
};

export default EmailSignup;