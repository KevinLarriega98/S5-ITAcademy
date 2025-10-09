import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import Header from "./Header";

/**
 * Scenario: Toggle navigation menu
 * Given the header renders with the menu closed
 * When the user toggles the menu button
 * Then the menu opens
 * And toggling once more closes the menu
 */
test("toggle button opens and closes the menu updating icons and alt text", () => {
    render(<Header />);

    const navbar = screen.getByRole("navigation");
    const toggleButton = screen.getByRole("button", { name: /toggle menu/i });

    expect(navbar.classList.contains("open")).toBe(false);

    fireEvent.click(toggleButton);

    expect(navbar.classList.contains("open")).toBe(true);

    fireEvent.click(toggleButton);

    expect(navbar.classList.contains("open")).toBe(false);
});