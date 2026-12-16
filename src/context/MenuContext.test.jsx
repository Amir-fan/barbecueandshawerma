import { useState } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MenuProvider, useMenu } from "./MenuContext";

vi.mock("../lib/supabase", () => ({ isSupabaseConfigured: false, supabase: null }));

function CatalogProbe() {
  const { createItem, deleteItem, menuItems } = useMenu();
  const [createdId, setCreatedId] = useState("");

  return (
    <>
      <output data-testid="count">{menuItems.length}</output>
      <button onClick={async () => setCreatedId((await createItem({
        name: "صنف تجريبي",
        description: "",
        price: 350,
        category: "chicken_shawarma",
        image: "",
      })).id)}>add</button>
      <button onClick={() => deleteItem(createdId)} disabled={!createdId}>remove</button>
    </>
  );
}

describe("MenuProvider", () => {
  it("persists item edits and removes deleted items from the active catalog", async () => {
    render(<MenuProvider><CatalogProbe /></MenuProvider>);
    const startingCount = Number(screen.getByTestId("count").textContent);

    fireEvent.click(screen.getByRole("button", { name: "add" }));
    await waitFor(() => expect(screen.getByTestId("count").textContent).toBe(String(startingCount + 1)));
    expect(localStorage.getItem("bbs_menu_catalog_v1")).toContain("صنف تجريبي");

    fireEvent.click(screen.getByRole("button", { name: "remove" }));
    await waitFor(() => expect(screen.getByTestId("count").textContent).toBe(String(startingCount)));
  });
});
