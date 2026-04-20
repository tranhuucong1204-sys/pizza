import dbConnect from "@/libs/mongodb";
import Order from "@/libs/models/Order";
import User from "@/libs/models/User";
import Table from "@/libs/models/Table";

export async function GET() {
  try {
    await dbConnect();

    const now = new Date();
    const startOfToday = new Date(now.setHours(0, 0, 0, 0));
    const sevenDaysAgo = new Date(new Date().setDate(new Date().getDate() - 6));
    sevenDaysAgo.setHours(0, 0, 0, 0);

    // 1. Today's Revenue & Orders
    const todayStats = await Order.aggregate([
      { 
        $match: { 
          createdAt: { $gte: startOfToday },
          status: 'delivered'
        } 
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalAmount" },
          totalOrders: { $count: {} }
        }
      }
    ]);

    const revenueToday = todayStats[0]?.totalRevenue || 0;
    const ordersToday = todayStats[0]?.totalOrders || 0;

    // 2. New Users Today
    const usersToday = await User.countDocuments({
      createdAt: { $gte: startOfToday }
    });

    // 3. Tables in Use
    // We count tables that have an active dine_in order (not delivered or cancelled)
    const tablesInUseCount = await Order.distinct("tableName", {
      orderType: 'dine_in',
      status: { $in: ['pending', 'confirmed', 'shipped'] }
    });

    // Total tables
    const totalTables = await Table.countDocuments();

    // 4. Weekly Revenue (Last 7 days)
    const weeklyData = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo },
          status: 'delivered'
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          revenue: { $sum: "$totalAmount" }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    // Fill missing days with 0
    const dayLabels = ["Chủ nhật", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
    const chartLabels = [];
    const chartData = [];
    
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        const dayName = dayLabels[d.getDay()];
        
        chartLabels.push(dayName);
        const dayRecord = weeklyData.find(item => item._id === dateStr);
        chartData.push(dayRecord ? dayRecord.revenue : 0);
    }

    // 5. Recent Orders (Only Completed ones)
    const recentOrders = await Order.find({ status: 'delivered' })
      .sort({ createdAt: -1 })
      .limit(5);

    return Response.json({
      success: true,
      stats: {
        revenueToday,
        ordersToday,
        usersToday,
        tablesInUse: tablesInUseCount.length,
        totalTables
      },
      chart: {
        labels: chartLabels,
        data: chartData
      },
      recentOrders
    });

  } catch (error) {
    console.error("Dashboard Stats Error:", error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
