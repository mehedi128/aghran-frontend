import { Order } from '../types';

export type OrderDraft = Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'status' | 'trackingSteps'>;

/** Builds a full order record from the checkout data. Does not send or store anything. */
export const createOrder = (orderData: OrderDraft, customOrderNumber?: string): Order => {
  const randomSuffix = Math.floor(10000 + Math.random() * 90000);
  return {
    ...orderData,
    id: `ord-${Date.now()}`,
    orderNumber: customOrderNumber || `AGH-${randomSuffix}`,
    createdAt: new Date().toISOString(),
    status: 'Confirmed',
    trackingSteps: [
      { title: 'Order Placed & Verified', description: 'We received your order and sent SMS confirmation.', completed: true, date: 'Just Now' },
      { title: 'Kitchen Handcrafting & Packing', description: 'Freshly prepared and packed in food-grade packaging.', completed: false },
      { title: 'Quality Inspection', description: 'Passed 100% adulteration and hygiene check.', completed: false },
      { title: 'Handed to Courier Partner', description: 'Dispatched for fast doorstep delivery.', completed: false },
      { title: 'Delivered', description: 'Enjoy the authentic homemade taste!', completed: false }
    ]
  };
};
