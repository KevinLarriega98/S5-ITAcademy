import { fireEvent, render } from "@testing-library/react";
import { expect, test } from "vitest";

import FAQs from "./FAQs";

/**
 * Scenario: Toggle each FAQ answer
 * Given the FAQs component renders with collapsible items
 * When a question header is clicked
 * Then its answer opens
 * And clicking again closes it
 */
test("opens and closes each FAQ item when the summary is clicked", () => {
    const { container } = render(<FAQs />);
    const detailsElements = Array.from(container.querySelectorAll("details"));

    expect(detailsElements.length).toBeGreaterThan(0);

    detailsElements.forEach((detailsEl) => {
        const summary = detailsEl.querySelector("summary");
        expect(detailsEl.open).toBe(false);
        expect(summary).not.toBeNull();

        if (!summary) {
            return;
        }

        fireEvent.click(summary);
        expect(detailsEl.open).toBe(true);

        fireEvent.click(summary);
        expect(detailsEl.open).toBe(false);
    });
});