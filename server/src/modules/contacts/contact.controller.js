import mongoose from "mongoose";
import {
  listContactInquiries,
  resendContactInquiryNotification,
  submitContactInquiry,
  updateContactInquiryStatus
} from "./contact.service.js";
import {
  contactInquirySchema,
  contactInquiryStatusSchema
} from "./contact.validation.js";

export async function createContactInquiry(req, res) {
  const parsedInquiry = contactInquirySchema.safeParse(req.body);
  if (!parsedInquiry.success) {
    return res.status(400).json({
      success: false,
      message: "Please check your contact details and message.",
      errors: parsedInquiry.error.flatten().fieldErrors
    });
  }

  try {
    await submitContactInquiry(parsedInquiry.data);
  } catch (error) {
    console.error("Contact inquiry could not be saved:", error.message);
    return res.status(503).json({
      success: false,
      message: "Your message could not be submitted. Please email kashatrading@gmail.com directly."
    });
  }

  return res.status(201).json({
    success: true,
    message: "Thank you for reaching out. Our team will respond as soon as possible."
  });
}

export async function getContactInquiries(req, res) {
  const status = req.query.status || "";
  const allowedStatuses = ["new", "in_progress", "resolved"];
  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "The requested inquiry status is invalid."
    });
  }

  try {
    const inquiries = await listContactInquiries(status);
    return res.status(200).json({ success: true, inquiries });
  } catch (error) {
    console.error("Contact inquiries could not be loaded:", error.message);
    return res.status(500).json({
      success: false,
      message: "Contact inquiries could not be loaded."
    });
  }
}

export async function updateContactInquiry(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "The inquiry ID is invalid." });
  }

  const parsedStatus = contactInquiryStatusSchema.safeParse(req.body);
  if (!parsedStatus.success) {
    return res.status(400).json({
      success: false,
      message: "Choose a valid inquiry status."
    });
  }

  try {
    const inquiry = await updateContactInquiryStatus(req.params.id, parsedStatus.data.status);
    if (!inquiry) {
      return res.status(404).json({ success: false, message: "Contact inquiry not found." });
    }
    return res.status(200).json({ success: true, inquiry });
  } catch (error) {
    console.error("Contact inquiry status could not be updated:", error.message);
    return res.status(500).json({
      success: false,
      message: "Contact inquiry status could not be updated."
    });
  }
}

export async function retryContactNotification(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "The inquiry ID is invalid." });
  }

  try {
    const inquiry = await resendContactInquiryNotification(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ success: false, message: "Contact inquiry not found." });
    }
    return res.status(200).json({ success: true, inquiry });
  } catch (error) {
    console.error("Contact inquiry notification retry failed:", error.message);
    return res.status(502).json({
      success: false,
      message: "The inquiry email could not be sent. Check SMTP configuration and try again."
    });
  }
}