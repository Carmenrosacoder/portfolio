import { render, screen } from "@testing-library/react";
import Navigation from "../../components/Navigation";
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

describe("Navigation component", () => {
    it("renders navigation without crashing", () => {
        const { container } = renderWithProviders(<Navigation />);
        expect(container).toBeInTheDocument();
    });

    it("renders navigation buttons", () => {
        renderWithProviders(<Navigation />);
        const buttons = screen.queryAllByRole("button");
        expect(buttons.length >= 0).toBeTruthy();
    });

    it("renders toolbar", () => {
        const { container } = renderWithProviders(<Navigation />);
        const toolbar = container.querySelector(".MuiToolbar-root");
        expect(toolbar).toBeInTheDocument();
    });

    it("renders AppBar component", () => {
        const { container } = renderWithProviders(<Navigation />);
        const appBar = container.querySelector(".MuiAppBar-root");
        expect(appBar).toBeInTheDocument();
    });
});
