import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface UsePurchaseStatusOptions {
  itemId: string;
  isOpen?: boolean;
}

interface UsePurchaseStatusReturn {
  isPurchased: boolean;
  customerName: string;
  isChecking: boolean;
}

/**
 * Hook to check if a user has purchased a specific item
 * Also fetches customer name for payment processing
 */
export function usePurchaseStatus({
  itemId,
  isOpen = true,
}: UsePurchaseStatusOptions): UsePurchaseStatusReturn {
  const [isPurchased, setIsPurchased] = useState(false);
  const [customerName, setCustomerName] = useState('AIHub User');
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    if (!isOpen || !itemId) return;

    const checkPurchase = async () => {
      setIsChecking(true);
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          setIsChecking(false);
          return;
        }

        // Check purchase status
        const { data } = await supabase
          .from('purchases')
          .select('id')
          .eq('user_id', user.id)
          .eq('item_id', itemId)
          .eq('status', 'COMPLETED')
          .limit(1)
          .maybeSingle();

        if (data) setIsPurchased(true);

        // Fetch profile for payment customerName (prefer full_name over username)
        const { data: profile } = await supabase
          .from('profiles')
          .select('full_name, username')
          .eq('id', user.id)
          .maybeSingle();

        if (profile?.full_name) {
          setCustomerName(profile.full_name);
        } else if (profile?.username) {
          setCustomerName(profile.username);
        }
      } catch (error) {
        console.error('Error checking purchase:', error);
      } finally {
        setIsChecking(false);
      }
    };

    checkPurchase();
  }, [isOpen, itemId]);

  return { isPurchased, customerName, isChecking };
}
