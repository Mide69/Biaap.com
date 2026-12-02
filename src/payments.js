// Public merchant client ID copied from BIAAP's existing PayPal checkout.
// This is a browser identifier, not a client secret. Never put a secret here.
const CLIENT_ID =
  "AXsd2nk2fnU9mA3WUuKJiumvJUvIAI6yYXtaqqvyAQ6hG7YF0THWP7atEzDxzrxvBTPbWo44mp7Bqk2w";
const form = document.querySelector("#payment-form");
const status = document.querySelector("#payment-status");
let sdkPromise;
let checkoutBusy = false;
function loadPayPal() {
  if (window.paypal?.Buttons) return Promise.resolve(window.paypal);
  if (!sdkPromise)
    sdkPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `https://www.paypal.com/sdk/js?client-id=${CLIENT_ID}&currency=GBP&intent=capture&enable-funding=venmo,card&components=buttons`;
      script.onload = () =>
        window.paypal?.Buttons
          ? resolve(window.paypal)
          : reject(new Error("SDK unavailable"));
      script.onerror = () => {
        script.remove();
        sdkPromise = undefined;
        reject(new Error("SDK unavailable"));
      };
      document.head.append(script);
    });
  return sdkPromise;
}
function readPayment() {
  if (!form.reportValidity())
    throw new Error("Please check your payment details.");
  const purpose = form.elements.purpose.value.trim();
  const amount = form.elements.amount.value;
  if (
    !purpose ||
    !/^\d+(\.\d{1,2})?$/.test(amount) ||
    Number(amount) <= 0 ||
    Number(amount) > 100000
  )
    throw new Error("Enter a payment purpose and a valid amount in pounds.");
  return {
    purpose,
    amount: Number(amount).toFixed(2),
    invoice: form.elements.invoice.value.trim(),
  };
}
function setBusy(busy) {
  checkoutBusy = busy;
  for (const control of form.elements) control.disabled = busy;
}
form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (checkoutBusy) return;
  let payment;
  try {
    payment = readPayment();
  } catch (error) {
    status.textContent = error.message;
    return;
  }
  const continueButton = document.querySelector("#load-payment");
  continueButton.disabled = true;
  status.textContent = "Loading PayPal’s secure payment options…";
  try {
    const paypal = await loadPayPal();
    document.querySelector("#paypal-buttons").replaceChildren();
    await paypal
      .Buttons({
        style: {
          color: "gold",
          shape: "rect",
          label: "paypal",
          layout: "vertical",
        },
        createOrder: async (_data, actions) => {
          payment = readPayment();
          setBusy(true);
          const unit = {
            description: payment.purpose,
            amount: { currency_code: "GBP", value: payment.amount },
          };
          if (payment.invoice) unit.invoice_id = payment.invoice;
          try {
            return await actions.order.create({
              intent: "CAPTURE",
              purchase_units: [unit],
            });
          } catch (error) {
            setBusy(false);
            throw error;
          }
        },
        onApprove: async (_data, actions) => {
          status.textContent = "Confirming your payment with PayPal…";
          try {
            const order = await actions.order.capture();
            const capture = order.purchase_units?.[0]?.payments?.captures?.[0];
            if (
              order.status !== "COMPLETED" ||
              capture?.status !== "COMPLETED" ||
              capture.amount?.currency_code !== "GBP" ||
              capture.amount?.value !== payment.amount
            ) {
              status.textContent =
                "Your payment is not yet confirmed. Check PayPal and contact the practice before attempting another payment.";
              return;
            }
            document.querySelector("#paypal-buttons").replaceChildren();
            status.textContent = `Thank you. PayPal confirmed your payment of £${payment.amount}. Reference: ${capture.id}. Please call 020 8309 8808 to confirm your appointment or next steps.`;
          } catch {
            status.textContent =
              "We could not confirm the payment result. Check your PayPal activity or receipt and contact the practice before trying again.";
          }
        },
        onCancel: () => {
          setBusy(false);
          status.textContent =
            "Checkout was cancelled. You can review your details and try again.";
        },
        onError: () => {
          setBusy(false);
          status.textContent =
            "PayPal could not complete checkout. Check your PayPal activity before retrying, or call 020 8309 8808 for assistance.";
        },
      })
      .render("#paypal-buttons");
    status.textContent = `Review your payment of £${payment.amount} for ${payment.purpose}. Select a payment option below. PayPal determines which options are available.`;
  } catch {
    status.textContent =
      "PayPal could not be loaded. Check your connection and try again, or call 020 8309 8808.";
  } finally {
    if (!checkoutBusy) continueButton.disabled = false;
  }
});
