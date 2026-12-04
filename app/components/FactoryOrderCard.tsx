import { factoryOrders } from "../data/factory-orders";

export default function FactoryOrderCard({ locale }: { locale: keyof typeof factoryOrders }) {
  const order = factoryOrders[locale];
  return <aside className="factory-order-card">
    <h2>{order.heading}</h2>
    <dl>{order.tiers.map(tier => <div key={tier.title}>
      <dt>{tier.title}</dt>
      <dd><strong>{tier.minimum}</strong><span>{tier.detail}</span></dd>
    </div>)}</dl>
    <p>{order.delivery}</p>
  </aside>;
}
