import mongoose from "mongoose";
import {
  listOrderRequests,
  resendOrderNotification,
  submitOrderRequest,
  updateOrderRequestStatus
} from "./order.service.js";
import { orderRequestSchema, orderStatusSchema } from "./order.validation.js";

export async function createOrderRequest(req, res) {
  const parsedOrder = orderRequestSchema.safeParse(req.body);

  if (!parsedOrder.success) {
    return res.status(400).json({
      success: false,
      message: "Please check the order request details.",
      errors: parsedOrder.error.flatten().fieldErrors
    });
  }

  try {
    await submitOrderRequest(parsedOrder.data);
  } catch (error) {
    console.error("Order request could not be saved:", error.message);
    return res.status(503).json({
      success: false,
      message: "Order submission is temporarily unavailable. Please email kashatrading@gmail.com directly."
    });
  }

  return res.status(201).json({
    success: true,
    message: "Thank you. Our team will review your order request and respond within 1 business day."
  });
}

export async function getOrderRequests(req, res) {
  const status = req.query.status || "";
  const allowedStatuses = ["new", "reviewing", "responded", "closed"];
  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "The requested order status is invalid."
    });
  }

  try {
    const orders = await listOrderRequests(status);
    return res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error("Order requests could not be loaded:", error.message);
    return res.status(500).json({
      success: false,
      message: "Order requests could not be loaded."
    });
  }
}

export async function updateOrderStatus(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "The order ID is invalid." });
  }

  const parsedStatus = orderStatusSchema.safeParse(req.body);
  if (!parsedStatus.success) {
    return res.status(400).json({
      success: false,
      message: "Choose a valid order status."
    });
  }

  try {
    const order = await updateOrderRequestStatus(req.params.id, parsedStatus.data.status);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order request not found." });
    }
    return res.status(200).json({ success: true, order });
  } catch (error) {
    console.error("Order status could not be updated:", error.message);
    return res.status(500).json({
      success: false,
      message: "Order status could not be updated."
    });
  }
}

export async function retryOrderNotification(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "The order ID is invalid." });
  }

  try {
    const order = await resendOrderNotification(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order request not found." });
    }
    return res.status(200).json({ success: true, order });
  } catch (error) {
    console.error("Order notification retry failed:", error.message);
    return res.status(502).json({
      success: false,
      message: "The order email could not be sent. Check SMTP configuration and try again."
    });
  }
}