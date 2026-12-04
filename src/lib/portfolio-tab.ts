export type PortfolioTab = "projects" | "certificates" | "awards";

export const PORTFOLIO_TAB_EVENT = "portfolio-tab";

export function requestPortfolioTab(tab: PortfolioTab) {
  window.dispatchEvent(new CustomEvent(PORTFOLIO_TAB_EVENT, { detail: tab }));
  document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
}
