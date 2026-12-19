import { sendOrderNotification } from "../../config/mail.js";
import OrderRequest from "./order.model.js";

function notificationErrorCode(error) {
  return String(error.code || "MAIL_DELIVERY_FAILED").slice(0, 80);
}

export async function submitOrderRequest(orderData) {
  const order = await OrderRequest.create(orderData);

  try {
    await sendOrderNotification(order);
    order.notificationStatus = "sent";
    order.notificationSentAt = new Date();
    order.notificationErrorCode = "";
  } catch (error) {
    order.notificationStatus = "failed";
    order.notificationErrorCode = notificationErrorCode(error);
    console.error("Order notification email delivery failed:", error.message);
  }

  try {
    await order.save();
  } catch (error) {
    console.error("Order notification status could not be saved:", error.message);
  }

  return order;
}

export async function listOrderRequests(status = "") {
  const filter = status ? { status } : {};
  return OrderRequest.find(filter)
    .sort({ createdAt: -1 })
    .limit(300)
    .lean();
}

export async function updateOrderRequestStatus(id, status) {
  return OrderRequest.findByIdAndUpdate(
    id,
    { $set: { status } },
    { new: true, runValidators: true }
  ).lean();
}

export async function resendOrderNotification(id) {
  const order = await OrderRequest.findById(id);
  if (!order) return null;

  try {
    await sendOrderNotification(order);
    order.notificationStatus = "sent";
    order.notificationSentAt = new Date();
    order.notificationErrorCode = "";
    await order.save();
  } catch (error) {
    order.notificationStatus = "failed";
    order.notificationErrorCode = notificationErrorCode(error);
    try {
      await order.save();
    } catch (saveError) {
      console.error("Order notification status could not be saved:", saveError.message);
    }
    throw error;
  }

  return order;
}