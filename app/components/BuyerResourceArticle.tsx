import FactoryComparisonTable from "./FactoryComparisonTable";
import LandedCostCalculator from "./LandedCostCalculator";

const COST_CALCULATOR_SLUGS = new Set([
  "china-flyknit-shoe-manufacturing-cost-moq-guide",
  "launch-private-label-shoe-brand-50-pairs-guide",
]);

const COMPARISON_SLUGS = new Set([
  "open-mold-vs-custom-mold-shoe-factory-comparison",
]);

export default function BuyerResourceArticle({
  slug,
  locale = "en",
}: {
  slug: string;
  locale?: "en" | "zh";
}) {
  if (COST_CALCULATOR_SLUGS.has(slug)) {
    const isStarterLaunch = slug === "launch-private-label-shoe-brand-50-pairs-guide";
    return (
      <div className="resource-embedded-tool">
        <LandedCostCalculator
          locale={locale}
          defaultStyle={isStarterLaunch ? "flyknit" : "widetoe"}
          defaultQty={isStarterLaunch ? 50 : 100}
          defaultBranding="logo"
          defaultPacking="opp"
          sourceContext={`resource_${slug}`}
        />
      </div>
    );
  }

  if (COMPARISON_SLUGS.has(slug)) {
    return (
      <div className="resource-embedded-tool">
        <FactoryComparisonTable locale={locale} />
      </div>
    );
  }

  return null;
}
