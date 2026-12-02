import { json } from "zod";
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


export const adminUserDashboardService = async () => {
    const users = await User.find().select("-password").sort({ createdAt: -1 }).lean();
    const roleCount = {
        totalUsers: users.length,
        admin: 0,
        supervisor: 0,
        operator: 0
    }

    users.forEach((user) => {
        if(user.role in roleCount){
            roleCount[user.role]++
        }
    })

    return {metrics: roleCount, users}
} 

export const modifyUserRoleService = async(
    userId: string, 
    newRole: "operator" | "supervisor" | "admin"
) => {
    const allowedRoles = ["operator", "supervisor", "admin"];
    if(!allowedRoles.includes(newRole)){
        throw new Error("Invalid role specified");
    }

    const user = await User.findById(userId);
    if(!user){
        throw new Error("User not found")
    }

    if (user.role === "admin") {
        throw new Error("Cannot change an Admin's role!");
    }

    user.role = newRole;
    await user.save();

    const userObject = user.toObject();
    delete (userObject as any).password;

    return userObject;
}

export const deleteUserService = async (userId: string) => {
    if(!userId){
        throw new Error("userId and userRole required")
    }

    const deletedUser = await User.findByIdAndDelete(userId);

    return !!deletedUser;
}