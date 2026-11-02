import Assembly from "../models/Assembly";
import Product from "../models/Product";
import User from "../models/User";

export const adminAssemblyDashboardService = async () => {
    // 1. Fetch raw logs directly from the collections
    const allAssemblies = await Assembly.find().lean();
    const totalProductsCount = await Product.countDocuments();
    const operatorCount = await User.countDocuments({ role: "operator" });

    // 2. Compute state metrics with simple, readable reduce logic
    let completedCount = 0;
    let pendingCount = 0;
    let totalPartsScanned = 0;
    const productDistribution: Record<string, number> = {};

    allAssemblies.forEach((assembly) => {
        // Track lifecycle statuses
        if (assembly.status === "COMPLETE") {
            completedCount++;
        } else {
            pendingCount++;
        }

        // Count child sub-component scans
        totalPartsScanned += assembly.children?.length || 0;

        // Group manufacturing distribution quantities by Product Code
        productDistribution[assembly.productCode] = (productDistribution[assembly.productCode] || 0) + 1;
    });

    // 3. Slice recent activities logs (Latest 10 updates first)
    const recentAssemblies = await Assembly.find()
        .sort({ updatedAt: -1 })
        .limit(10)
        .lean();

    return {
        metrics: {
            totalAssemblies: allAssemblies.length,
            completedAssemblies: completedCount,
            pendingAssemblies: pendingCount,
            totalPartsScanned,
            totalProductsCount,
            operatorCount
        },
        productDistribution,
        recentAssemblies
    };
};
