import assert from "node:assert/strict";
import { test } from "node:test";
import { sendInquiryNotification, sendOrderNotification } from "./mail.js";

test("website email notifications fail explicitly when SMTP is not configured", async () => {
  delete process.env.SMTP_HOST;
  delete process.env.SMTP_PORT;
  delete process.env.SMTP_USER;
  delete process.env.SMTP_PASS;

  const order = {
    organizationName: "Example Organization",
    contactPersonName: "Buyer",
    emailAddress: "buyer@example.com",
    phoneNumber: "+251 911 234 567",
    category: "Agricultural Products",
    productsAndQuantity: "Sesame, 20 tonnes"
  };
  const inquiry = {
    name: "Buyer",
    emailAddress: "buyer@example.com",
    message: "Please contact me."
  };

  await assert.rejects(sendOrderNotification(order), { code: "MAIL_NOT_CONFIGURED" });
  await assert.rejects(sendInquiryNotification(inquiry), { code: "MAIL_NOT_CONFIGURED" });
});
