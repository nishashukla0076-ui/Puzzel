import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import PlayerSetup from "../components/PlayerSetup.jsx";

describe("PlayerSetup", () => {
  it("submits the entered player name", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<PlayerSetup error={null} isLoading={false} onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/player name/i), "Ava");
    await user.click(screen.getByRole("button", { name: /start new game/i }));

    expect(onSubmit).toHaveBeenCalledWith("Ava");
  });
});
