import nodemailer from "nodemailer";

function getSmtpSettings() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    const error = new Error("SMTP settings are not configured.");
    error.code = "MAIL_NOT_CONFIGURED";
    throw error;
  }

  const port = Number(SMTP_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    const error = new Error("SMTP_PORT must be a valid port number.");
    error.code = "MAIL_CONFIGURATION_INVALID";
    throw error;
  }

  return {
    host: SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE
      ? process.env.SMTP_SECURE === "true"
      : port === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  };
}

async function sendWebsiteNotification({ subject, replyTo, text }) {
  const settings = getSmtpSettings();
  const transporter = nodemailer.createTransport(settings);
  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: "kashatrading@gmail.com",
    replyTo,
    subject,
    text
  });
}

export async function sendOrderNotification(order) {
  const message = [
    "A new order or quotation request was submitted through the Kasha Forest website.",
    "",
    `Organization: ${order.organizationName}`,
    `Contact person: ${order.contactPersonName}`,
    `Organization type: ${order.organizationType || "Not provided"}`,
    `Email: ${order.emailAddress}`,
    `Phone: ${order.phoneNumber}`,
    `Category: ${order.category}`,
    "",
    "Products and quantities:",
    order.productsAndQuantity,
    "",
    `Delivery location and preferred timeline: ${order.deliveryLocationTimeline || "Not provided"}`,
    "",
    "Additional notes or specifications:",
    order.additionalNotes || "Not provided"
  ].join("\n");

  await sendWebsiteNotification({
    subject: "New order request - Kasha Forest website",
    replyTo: order.emailAddress,
    text: message
  });
}

export async function sendInquiryNotification(inquiry) {
  const message = [
    "A new contact inquiry was submitted through the Kasha Forest website.",
    "",
    `Name: ${inquiry.name}`,
    `Organization: ${inquiry.organization || "Not provided"}`,
    `Email: ${inquiry.emailAddress}`,
    `Subject: ${inquiry.subject || "Not provided"}`,
    "",
    "Message:",
    inquiry.message
  ].join("\n");

  await sendWebsiteNotification({
    subject: "New contact inquiry - Kasha Forest website",
    replyTo: inquiry.emailAddress,
    text: message
  });
}