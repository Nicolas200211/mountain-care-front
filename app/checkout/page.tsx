import { CheckoutView } from '../../modules/checkout/views/CheckoutView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Completar Compra - Mountain Care',
  description: 'Finaliza tu pedido de cosmética botánica natural.',
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
