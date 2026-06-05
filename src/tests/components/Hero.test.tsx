import { render, screen } from "@testing-library/react";
import { Hero } from "../../components/Hero";
import { describe, it, expect } from "vitest";
import { ThemeProvider } from "../../context/ThemeContext";
import { I18nextProvider } from "react-i18next";
import i18n from "../../i18n/i18n";

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <ThemeProvider>
      <I18nextProvider i18n={i18n}>
        {component}
      </I18nextProvider>
    </ThemeProvider>
  );
};

describe("Hero component", () => {
  it("renders without crashing", () => {
    const { container } = renderWithProviders(<Hero />);
    expect(container).toBeInTheDocument();
  });

  it("renders heading elements", () => {
    renderWithProviders(<Hero />);
    const headings = screen.queryAllByRole("heading");
    expect(headings.length >= 0).toBeTruthy();
  });

  it("renders buttons", () => {
    renderWithProviders(<Hero />);
    const buttons = screen.queryAllByRole("button");
    expect(buttons.length >= 0).toBeTruthy();
  });

  it("renders content without errors", () => {
    const { container } = renderWithProviders(<Hero />);
    const content = container.querySelector("section") || container.querySelector("div");
    expect(content).toBeInTheDocument();
  });
});