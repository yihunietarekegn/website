import mongoose from "mongoose";

const orderRequestSchema = new mongoose.Schema({
  organizationName: { type: String, required: true, trim: true, maxlength: 200 },
  contactPersonName: { type: String, required: true, trim: true, maxlength: 160 },
  organizationType: { type: String, default: "" },
  emailAddress: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  phoneNumber: { type: String, required: true, trim: true, maxlength: 32 },
  category: { type: String, required: true, enum: ["Agricultural Products", "Industrial Plant"] },
  productsAndQuantity: { type: String, required: true, trim: true, maxlength: 5000 },
  deliveryLocationTimeline: { type: String, default: "", trim: true, maxlength: 1000 },
  additionalNotes: { type: String, default: "", trim: true, maxlength: 5000 },
  status: {
    type: String,
    enum: ["new", "reviewing", "responded", "closed"],
    default: "new"
  },
  notificationStatus: {
    type: String,
    enum: ["pending", "sent", "failed"],
    default: "pending"
  },
  notificationErrorCode: { type: String, default: "" },
  notificationSentAt: { type: Date, default: null }
}, { timestamps: true });

orderRequestSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model("OrderRequest", orderRequestSchema);