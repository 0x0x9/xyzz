
import OrdersClient from "./client";
import { Suspense } from "react";

export const metadata = {
  title: 'Mes Commandes - (X)yzz.ai',
  description: 'Consultez l\'historique de vos commandes et suivez vos livraisons.',
};

const OrdersPage = () => {
  return (
    <Suspense>
      <OrdersClient />
    </Suspense>
  );
};

export default OrdersPage;
