import mongoose from "mongoose";

const contactInquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 160 },
  organization: { type: String, default: "", trim: true, maxlength: 200 },
  emailAddress: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  subject: { type: String, default: "", trim: true, maxlength: 200 },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
  status: {
    type: String,
    enum: ["new", "in_progress", "resolved"],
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

contactInquirySchema.index({ status: 1, createdAt: -1 });

export default mongoose.model("ContactInquiry", contactInquirySchema);