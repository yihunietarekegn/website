import { sendInquiryNotification } from "../../config/mail.js";
import ContactInquiry from "./contact.model.js";

function notificationErrorCode(error) {
  return String(error.code || "MAIL_DELIVERY_FAILED").slice(0, 80);
}

export async function submitContactInquiry(inquiryData) {
  const inquiry = await ContactInquiry.create(inquiryData);

  try {
    await sendInquiryNotification(inquiry);
    inquiry.notificationStatus = "sent";
    inquiry.notificationSentAt = new Date();
    inquiry.notificationErrorCode = "";
  } catch (error) {
    inquiry.notificationStatus = "failed";
    inquiry.notificationErrorCode = notificationErrorCode(error);
    console.error("Contact inquiry notification failed:", error.message);
  }

  try {
    await inquiry.save();
  } catch (error) {
    console.error("Contact inquiry notification status could not be saved:", error.message);
  }

  return inquiry;
}

export async function listContactInquiries(status = "") {
  const filter = status ? { status } : {};
  return ContactInquiry.find(filter)
    .sort({ createdAt: -1 })
    .limit(300)
    .lean();
}

export async function updateContactInquiryStatus(id, status) {
  return ContactInquiry.findByIdAndUpdate(
    id,
    { $set: { status } },
    { new: true, runValidators: true }
  ).lean();
}

export async function resendContactInquiryNotification(id) {
  const inquiry = await ContactInquiry.findById(id);
  if (!inquiry) return null;

  try {
    await sendInquiryNotification(inquiry);
    inquiry.notificationStatus = "sent";
    inquiry.notificationSentAt = new Date();
    inquiry.notificationErrorCode = "";
    await inquiry.save();
  } catch (error) {
    inquiry.notificationStatus = "failed";
    inquiry.notificationErrorCode = notificationErrorCode(error);
    try {
      await inquiry.save();
    } catch (saveError) {
      console.error("Contact inquiry notification status could not be saved:", saveError.message);
    }
    throw error;
  }

  return inquiry;
}