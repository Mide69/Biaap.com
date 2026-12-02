import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";
const code = readFileSync(
  new URL("../src/payments.js", import.meta.url),
  "utf8",
);
async function setup({
  amount = "52",
  purpose = "Telephone consultation",
  invoice = "INV-1",
  captureStatus = "COMPLETED",
} = {}) {
  let submit,
    options,
    unit,
    cleared = false;
  const controls = {
    purpose: { value: purpose },
    amount: { value: amount },
    invoice: { value: invoice },
  };
  const form = {
    elements: Object.assign(Object.values(controls), controls),
    reportValidity: () => true,
    addEventListener: (_e, fn) => (submit = fn),
  };
  const status = { textContent: "" };
  const button = { disabled: false };
  const holder = { replaceChildren: () => (cleared = true) };
  const paypal = {
    Buttons: (o) => {
      options = o;
      return { render: async () => {} };
    },
  };
  const document = {
    querySelector: (s) =>
      ({
        "#payment-form": form,
        "#payment-status": status,
        "#load-payment": button,
        "#paypal-buttons": holder,
      })[s],
  };
  vm.runInNewContext(code, {
    document,
    window: { paypal },
    Number,
    Error,
    Promise,
  });
  await submit({ preventDefault() {} });
  return {
    controls,
    status,
    button,
    form,
    get options() {
      return options;
    },
    get cleared() {
      return cleared;
    },
    actions: {
      order: {
        create: async (order) => {
          unit = order.purchase_units[0];
          return "ORDER-1";
        },
        capture: async () => ({
          status: captureStatus,
          purchase_units: [
            {
              payments: {
                captures: [
                  {
                    id: "CAPTURE-1",
                    status: captureStatus,
                    amount: { currency_code: "GBP", value: "52.00" },
                  },
                ],
              },
            },
          ],
        }),
      },
    },
    get unit() {
      return unit;
    },
  };
}
test("valid payment creates GBP order with agreed purpose and invoice", async () => {
  const t = await setup();
  assert.ok(t.options);
  assert.equal(await t.options.createOrder({}, t.actions), "ORDER-1");
  assert.equal(t.unit.amount.value, "52.00");
  assert.equal(t.unit.amount.currency_code, "GBP");
  assert.equal(t.unit.description, "Telephone consultation");
  assert.equal(t.unit.invoice_id, "INV-1");
  assert.ok(t.controls.amount.disabled);
});
test("zero, negative, excess precision and blank purpose do not enable checkout", async () => {
  for (const x of [
    { amount: "0" },
    { amount: "-2" },
    { amount: "52.001" },
    { amount: "100001" },
    { purpose: "   " },
  ]) {
    const t = await setup(x);
    assert.equal(t.options, undefined);
    assert.match(t.status.textContent, /valid amount/);
  }
});
test("completed capture produces a confirmation only after PayPal reports completion", async () => {
  const t = await setup();
  await t.options.createOrder({}, t.actions);
  await t.options.onApprove({}, t.actions);
  assert.match(t.status.textContent, /PayPal confirmed/);
  assert.match(t.status.textContent, /CAPTURE-1/);
});
test("pending capture never claims payment success", async () => {
  const t = await setup({ captureStatus: "PENDING" });
  await t.options.createOrder({}, t.actions);
  await t.options.onApprove({}, t.actions);
  assert.match(t.status.textContent, /not yet confirmed/);
  assert.doesNotMatch(t.status.textContent, /PayPal confirmed/);
});
test("cancellation re-enables editing and reports cancellation", async () => {
  const t = await setup();
  await t.options.createOrder({}, t.actions);
  t.options.onCancel();
  assert.equal(t.controls.amount.disabled, false);
  assert.match(t.status.textContent, /cancelled/);
});
