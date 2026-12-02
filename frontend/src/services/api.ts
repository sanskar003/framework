import type { IUserData, IUserDataLogin } from "../types/auth";

export const getAssemblyByParentBarcode = async (parentBarcode: string) => {
    try {
        const response = await fetch(
            `https://congenial-lamp-g4r7p5xvwg5x2v6w5-5000.app.github.dev/api/assembly/${parentBarcode}`
        )
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message)
        };
        const data = await response.json()
        return data;

    } catch (error) {
        console.log("Error :", error);
        throw error;
    }
}


export const addPartToAssembly = async (parentBarcode: string, childBarcode: string) => {
    try {
        const response = await fetch(
            `https://congenial-lamp-g4r7p5xvwg5x2v6w5-5000.app.github.dev/api/assembly/${parentBarcode}/parts`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ childBarcode })
        }
        )

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message)
        };
        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Error :", error)
        throw error;
    }
}


export const getProductByProductCode = async (productCode: string) => {
    try {
        const response = await fetch(
            `https://congenial-lamp-g4r7p5xvwg5x2v6w5-5000.app.github.dev/api/product/${productCode}`
        )

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message)
        }
        const data = await response.json()
        return data;

    } catch (error) {
        console.log("Error :", error)
        throw error;
    }
}


export const uploadBulkProductImage = async (
    productCode: string,
    imageRecord: Record<string, File | null>
) => {
    try {
        const formData = new FormData();

        //dynamic append selected file using there type name as keys
        Object.entries(imageRecord).forEach(([imageType, file]) => {
            if (file) {
                formData.append(imageType, file)
            }
        })

        const response = await fetch(
            `https://congenial-lamp-g4r7p5xvwg5x2v6w5-5000.app.github.dev/api/product/${productCode}/images`, {
            method: "POST",
            body: formData
        }

        )
        if (!response.ok) {
            throw new Error("Failed to upload image");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Error :", error)
        throw error;
    }
}


export const register = async (userData: IUserData) => {
    try {
        const response = await fetch(
            `https://congenial-lamp-g4r7p5xvwg5x2v6w5-5000.app.github.dev/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        }
        )
        const data = await response.json();

        if (!response.ok) {
            // 🟢 Extract Zod error arrays correctly
            if (data.errors && data.errors.password && data.errors.password.length > 0) {
                throw new Error(data.errors.password[0]);
            }
            if (data.errors && data.errors.email && data.errors.email.length > 0) {
                throw new Error(data.errors.email[0]);
            }
            if (data.errors && data.errors.username && data.errors.username.length > 0) {
                throw new Error(data.errors.username[0]);
            }

            // Fallback for general errors stringified by backend
            throw new Error(data.message || data.error || "Registration failed");
        }

        // 🟢 FIX: Return the already parsed data object instead of reading response stream again
        return data;
    } catch (error) {
        console.log("Error :", error);
        throw error;
    }
}


export interface ILoginResponse {
    message: string;
    token: string;
    user: {
        username: string;
        role: "operator" | "supervisor" | "admin";
    }
}
export const login = async (userData: IUserDataLogin): Promise<ILoginResponse> => {
    try {
        const response = await fetch(
            `https://congenial-lamp-g4r7p5xvwg5x2v6w5-5000.app.github.dev/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        }
        )

        const data = await response.json()

        if (!response.ok) {
            // Throw the exact error message string your backend sent back
            throw new Error(data.error || "Invalid username or password");
        }

        return data;
    } catch (error) {
        console.log("Error: ", error)
        throw error;
    }
}


export const getAdminAssemblyDashboard = async () => {
    try {
        const token = localStorage.getItem("token"); // Pull authentication token

        const response = await fetch(
            `https://congenial-lamp-g4r7p5xvwg5x2v6w5-5000.app.github.dev/admin/adminassemblydashboard`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Failed to load live database summaries.");
        }

        const data = await response.json();
        return data; // Returns your { success: true, data: ... } packet

    } catch (error) {
        console.log("Error :", error);
        throw error;
    }
};


export const getAdminUsersDashboard = async () => {
    try {
        const token = localStorage.getItem("token");

        const response = await fetch(
            `https://congenial-lamp-g4r7p5xvwg5x2v6w5-5000.app.github.dev/admin/adminusersdashboard`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            })

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Failed to load users database data.");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Error :", error);
        throw error;
    }
}

export const postModifyUserRole = async (userId: string, newRole: string) => {
    try {
        const token = localStorage.getItem("token");

        const response = await fetch(
            `https://congenial-lamp-g4r7p5xvwg5x2v6w5-5000.app.github.dev/admin/modifyuserrole`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ userId, newRole })
            })

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Failed to update user role.");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Error :", error);
        throw error;
    }
}


export const deleteUser = async (userId: string) => {
    try {
        const token = localStorage.getItem("token")

        const response = await fetch(
            `https://congenial-lamp-g4r7p5xvwg5x2v6w5-5000.app.github.dev/admin/deleteUser`,
            {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ userId })
            })

            const data = await response.json();
            return data;
    } catch (error) {
        console.log("Error :", error);
        throw error;
    }
}