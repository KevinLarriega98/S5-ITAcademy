import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import Tabs from "./Tabs";

/**
 * Scenario: Switch active tab panels
 * Given the Tabs component renders with the first panel active
 * When the user selects each tab
 * Then only the matching panel is active for that selection
 */
test("activates only the panel that matches the selected tab", () => {
    const { container } = render(<Tabs />);
    const getPanels = () => Array.from(container.querySelectorAll(".tab-content"));

    let panels = getPanels();
    expect(panels.length).toBe(3);
    expect(panels[0].classList.contains("active")).toBe(true);
    expect(panels[1].classList.contains("active")).toBe(false);
    expect(panels[2].classList.contains("active")).toBe(false);

    fireEvent.click(screen.getByRole("button", { name: "Speedy Searching" }));

    panels = getPanels();
    expect(panels[0].classList.contains("active")).toBe(false);
    expect(panels[1].classList.contains("active")).toBe(true);
    expect(panels[2].classList.contains("active")).toBe(false);

    fireEvent.click(screen.getByRole("button", { name: "Easy Sharing" }));

    panels = getPanels();
    expect(panels[0].classList.contains("active")).toBe(false);
    expect(panels[1].classList.contains("active")).toBe(false);
    expect(panels[2].classList.contains("active")).toBe(true);
});