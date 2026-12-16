import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import { MenuProvider } from "../context/MenuContext";
import { AdminAccess } from "./AdminAccess";

vi.mock("../lib/supabase", () => ({ isSupabaseConfigured: false, supabase: null }));

describe("AdminAccess", () => {
  it("does not expose the control panel before the secure backend is configured", () => {
    render(<AuthProvider><AdminAccess /></AuthProvider>);

    expect(screen.getByRole("heading", { name: "يلزم إعداد قاعدة البيانات" })).toBeTruthy();
    expect(screen.queryByText("إدارة المنيو")).toBeNull();
  });

  it("permits local-only preview without exposing it as a production bypass", () => {
    render(<AuthProvider><MenuProvider><AdminAccess previewMode /></MenuProvider></AuthProvider>);

    expect(screen.getByRole("heading", { name: "إدارة المنيو" })).toBeTruthy();
  });
});
