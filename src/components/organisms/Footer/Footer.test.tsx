import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import Footer from "./Footer";

const getEmailInput = () => screen.getByPlaceholderText("Enter your email address") as HTMLInputElement;
const getSubmitButton = () => screen.getByRole("button", { name: /contact us/i });
const getErrorMessage = () => screen.getByRole("alert");

/**
 * Scenario: Validate email submission in the footer
 * Given the Footer component renders with the signup form available
 * When the user submits an invalid email
 * Then an error shows and focus returns to the input
 * And providing a valid email clears the error and resets the form
 */
test("shows an error for invalid email and clears it after submitting a valid one", () => {
    render(<Footer />);

    const emailInput = getEmailInput();
    const submitButton = getSubmitButton();

    fireEvent.input(emailInput, { target: { value: "invalid" } });
    fireEvent.click(submitButton);

    expect(document.activeElement).toBe(emailInput);

    const errorMessage = getErrorMessage();
    expect(errorMessage.getAttribute("aria-hidden")).toBe("false");

    fireEvent.input(emailInput, { target: { value: "valid@example.com" } });
    expect(errorMessage.getAttribute("aria-hidden")).toBe("true");

    fireEvent.click(submitButton);

    expect(emailInput.value).toBe("");
    expect(errorMessage.getAttribute("aria-hidden")).toBe("true");
});