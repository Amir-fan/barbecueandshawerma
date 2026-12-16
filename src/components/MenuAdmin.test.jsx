import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MenuProvider } from "../context/MenuContext";
import { MenuAdmin } from "./MenuAdmin";

vi.mock("../lib/supabase", () => ({ isSupabaseConfigured: false, supabase: null }));

describe("MenuAdmin", () => {
  it("creates and deletes a menu item through the admin interface", async () => {
    render(<MenuProvider><MenuAdmin /></MenuProvider>);

    fireEvent.click(screen.getByRole("button", { name: "إضافة صنف جديد", exact: true }));
    fireEvent.change(screen.getByLabelText("اسم الصنف"), { target: { value: "صنف اختبار" } });
    fireEvent.change(screen.getByLabelText(/السعر/), { target: { value: "425" } });
    fireEvent.change(screen.getByLabelText(/القسم/), { target: { value: "chicken_shawarma" } });
    fireEvent.click(screen.getByRole("button", { name: "حفظ الصنف" }));

    await waitFor(() => expect(screen.getByRole("heading", { name: "صنف اختبار" })).toBeTruthy());

    fireEvent.click(screen.getByRole("button", { name: "حذف صنف اختبار" }));
    fireEvent.click(screen.getByRole("button", { name: "حذف الصنف" }));

    await waitFor(() => expect(screen.queryByRole("heading", { name: "صنف اختبار" })).toBeNull());
  });
});
