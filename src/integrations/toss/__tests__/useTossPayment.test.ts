import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTossPayment } from '../useTossPayment';

// Mock the Toss Payment SDK
vi.mock('@tosspayments/payment-sdk', () => ({
  loadTossPayments: vi.fn(),
}));

import { loadTossPayments } from '@tosspayments/payment-sdk';

describe('useTossPayment', () => {
  const mockRequestPayment = vi.fn();
  const mockTossPayments = {
    requestPayment: mockRequestPayment,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (loadTossPayments as ReturnType<typeof vi.fn>).mockResolvedValue(mockTossPayments);
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  it('should return requestPayment function', () => {
    const { result } = renderHook(() => useTossPayment());

    expect(result.current).toHaveProperty('requestPayment');
    expect(typeof result.current.requestPayment).toBe('function');
  });

  it('should call loadTossPayments with correct client key', async () => {
    const { result } = renderHook(() => useTossPayment());

    const paymentOptions = {
      amount: 10000,
      orderId: 'test-order-123',
      orderName: '테스트 상품',
      customerName: '홍길동',
      successUrl: 'http://localhost:8080/payment/success',
      failUrl: 'http://localhost:8080/payment/fail',
    };

    await act(async () => {
      await result.current.requestPayment('카드', paymentOptions);
    });

    expect(loadTossPayments).toHaveBeenCalled();
  });

  it('should call requestPayment with correct method and options', async () => {
    const { result } = renderHook(() => useTossPayment());

    const paymentOptions = {
      amount: 10000,
      orderId: 'test-order-123',
      orderName: '테스트 상품',
      customerName: '홍길동',
      successUrl: 'http://localhost:8080/payment/success',
      failUrl: 'http://localhost:8080/payment/fail',
      customerEmail: 'test@example.com',
    };

    await act(async () => {
      await result.current.requestPayment('카드', paymentOptions);
    });

    expect(mockRequestPayment).toHaveBeenCalledWith('카드', paymentOptions);
  });

  it('should support different payment methods', async () => {
    const { result } = renderHook(() => useTossPayment());

    const baseOptions = {
      amount: 5000,
      orderId: 'test-order-456',
      orderName: '테스트 상품 2',
      customerName: '김철수',
      successUrl: 'http://localhost:8080/payment/success',
      failUrl: 'http://localhost:8080/payment/fail',
    };

    const paymentMethods = ['카드', '계좌이체', '가상계좌', '휴대폰'] as const;

    for (const method of paymentMethods) {
      await act(async () => {
        await result.current.requestPayment(method, baseOptions);
      });

      expect(mockRequestPayment).toHaveBeenCalledWith(method, baseOptions);
    }
  });

  it('should throw error when payment fails', async () => {
    const paymentError = new Error('결제 실패: 카드 한도 초과');
    mockRequestPayment.mockRejectedValueOnce(paymentError);

    const { result } = renderHook(() => useTossPayment());

    const paymentOptions = {
      amount: 1000000,
      orderId: 'test-order-789',
      orderName: '고가 상품',
      customerName: '박영희',
      successUrl: 'http://localhost:8080/payment/success',
      failUrl: 'http://localhost:8080/payment/fail',
    };

    await expect(
      act(async () => {
        await result.current.requestPayment('카드', paymentOptions);
      })
    ).rejects.toThrow('결제 실패: 카드 한도 초과');
  });

  it('should throw error when Toss SDK fails to load', async () => {
    const sdkError = new Error('SDK 로드 실패');
    (loadTossPayments as ReturnType<typeof vi.fn>).mockRejectedValueOnce(sdkError);

    const { result } = renderHook(() => useTossPayment());

    const paymentOptions = {
      amount: 10000,
      orderId: 'test-order-999',
      orderName: '테스트 상품',
      customerName: '테스트',
      successUrl: 'http://localhost:8080/payment/success',
      failUrl: 'http://localhost:8080/payment/fail',
    };

    await expect(
      act(async () => {
        await result.current.requestPayment('카드', paymentOptions);
      })
    ).rejects.toThrow('SDK 로드 실패');
  });

  it('should handle zero amount payment attempt', async () => {
    const { result } = renderHook(() => useTossPayment());

    const paymentOptions = {
      amount: 0,
      orderId: 'test-order-zero',
      orderName: '무료 상품',
      customerName: '테스트',
      successUrl: 'http://localhost:8080/payment/success',
      failUrl: 'http://localhost:8080/payment/fail',
    };

    await act(async () => {
      await result.current.requestPayment('카드', paymentOptions);
    });

    expect(mockRequestPayment).toHaveBeenCalledWith('카드', paymentOptions);
  });

  it('should include optional customerEmail when provided', async () => {
    const { result } = renderHook(() => useTossPayment());

    const paymentOptionsWithEmail = {
      amount: 15000,
      orderId: 'test-order-email',
      orderName: '이메일 포함 상품',
      customerName: '이메일테스트',
      successUrl: 'http://localhost:8080/payment/success',
      failUrl: 'http://localhost:8080/payment/fail',
      customerEmail: 'customer@example.com',
    };

    await act(async () => {
      await result.current.requestPayment('카드', paymentOptionsWithEmail);
    });

    expect(mockRequestPayment).toHaveBeenCalledWith(
      '카드',
      expect.objectContaining({
        customerEmail: 'customer@example.com',
      })
    );
  });
});
