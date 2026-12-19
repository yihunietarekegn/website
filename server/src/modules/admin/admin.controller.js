import OrderRequest from "../orders/order.model.js";
import ContactInquiry from "../contacts/contact.model.js";

export async function getDashboardSummary(_req, res) {
  try {
    const [
      totalOrders,
      newOrders,
      openOrders,
      totalInquiries,
      newInquiries,
      recentOrders,
      recentInquiries
    ] = await Promise.all([
      OrderRequest.countDocuments(),
      OrderRequest.countDocuments({ status: "new" }),
      OrderRequest.countDocuments({ status: { $in: ["new", "reviewing"] } }),
      ContactInquiry.countDocuments(),
      ContactInquiry.countDocuments({ status: "new" }),
      OrderRequest.find().sort({ createdAt: -1 }).limit(5).lean(),
      ContactInquiry.find().sort({ createdAt: -1 }).limit(5).lean()
    ]);

    return res.status(200).json({
      success: true,
      summary: {
        totalOrders,
        newOrders,
        openOrders,
        totalInquiries,
        newInquiries
      },
      recentOrders,
      recentInquiries
    });
  } catch (error) {
    console.error("Admin dashboard summary could not be loaded:", error.message);
    return res.status(500).json({
      success: false,
      message: "Dashboard information could not be loaded."
    });
  }
}
