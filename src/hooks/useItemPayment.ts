import { useTossPayment } from '@/integrations/toss/useTossPayment';
import { track } from '@/lib/analytics';

interface PayableItem {
  id: string;
  title: string;
  price: number;
}

type ItemType =
  | 'preset_agent'
  | 'preset_design'
  | 'preset_template'
  | 'preset_prompt_template'
  | 'preset_workflow'
  | string;

interface UseItemPaymentReturn {
  initiatePayment: (
    item: PayableItem,
    itemType: ItemType,
    customerName: string,
    onClose?: () => void
  ) => Promise<void>;
}

/**
 * Hook to handle Toss payment initiation for items
 * Encapsulates payment logic with consistent URL structure and error handling
 */
export function useItemPayment(): UseItemPaymentReturn {
  const { requestPayment } = useTossPayment();

  const initiatePayment = async (
    item: PayableItem,
    itemType: ItemType,
    customerName: string,
    onClose?: () => void
  ) => {
    try {
      // PostHog: 결제 버튼 클릭 이벤트
      track('purchase_button_clicked', {
        item_type: itemType,
        item_id: item.id,
        price: item.price,
      });

      // Close modal first to prevent focus trap/z-index issues with Toss popup
      onClose?.();

      // SECURITY: Use cryptographically secure UUID for order ID
      const orderId = `order_${crypto.randomUUID()}`;

      await requestPayment('카드', {
        amount: item.price,
        orderId,
        orderName: item.title,
        customerName,
        successUrl: `${window.location.origin}/payment/success?itemId=${item.id}&itemType=${itemType}`,
        failUrl: `${window.location.origin}/payment/fail`,
      });
    } catch (error: any) {
      console.error('Payment failed', error);
      alert(`결제 시작 실패: ${error.message || error}`);
    }
  };

  return { initiatePayment };
}
