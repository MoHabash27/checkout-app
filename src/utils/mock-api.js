/**
 * Mocked payment + order API.
 * Swap the internals for real `fetch()` calls to your backend
 * (or to the Shell's shared API gateway) when going to production.
 */
export function mockChargePayment({ amount }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate an occasional decline for realism / testability.
      if (amount <= 0) {
        reject(new Error('Invalid amount'));
        return;
      }
      resolve({
        success: true,
        transactionId: `txn_${Math.random().toString(36).slice(2, 11)}`,
        amount
      });
    }, 900);
  });
}

export function generateOrderId() {
  const date = new Date();
  const stamp = date.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ORD-${stamp}-${rand}`;
}
