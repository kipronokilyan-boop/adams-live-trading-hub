import { createFileRoute } from '@tanstack/react-router';
import { ACCOUNT_TEST_MODE } from '@/lib/test-trading-rules';

export const Route = createFileRoute('/api/public/nowpayments-ipn')({
  server: { handlers: {
    POST: async ({ request }) => {
      if (ACCOUNT_TEST_MODE) return new Response('Deposits disabled during testing', { status: 503 });
      const secret = process.env['NOWPAYMENTS_IPN_SECRET'];
      if (!secret) return new Response('Payment notifications not configured', { status: 503 });
      const raw = await request.text();
      if (raw.length > 65536) return new Response('Invalid payload', { status: 413 });
      let body: unknown;
      try { body = JSON.parse(raw); } catch { return new Response('Invalid JSON', { status: 400 }); }
      const { verifyIpn, paymentSchema, reconcilePayment } = await import('@/lib/nowpayments.server');
      if (!await verifyIpn(body, request.headers.get('x-nowpayments-sig'), secret)) return new Response('Invalid signature', { status: 401 });
      const parsed = paymentSchema.safeParse(body);
      if (!parsed.success) return new Response('Invalid payment', { status: 400 });
      try {
        // Fetch authoritative payment details too: signed notifications are not
        // permitted to choose a user or arbitrary credit amount.
        await reconcilePayment(parsed.data.payment_id);
        return new Response('ok');
      } catch (error) {
        console.error('NOWPayments reconciliation failed', error);
        return new Response('Payment update could not be applied', { status: 503 });
      }
    },
  } },
});