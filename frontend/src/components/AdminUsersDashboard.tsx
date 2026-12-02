import { useEffect, useState } from "react";
import { getAdminUsersDashboard } from "../services/api";
import { AdminUserRoleProfile } from "./AdminUserRoleProfile";
import { Link } from "react-router-dom";

interface User {
  _id: string;
  username: string;
  email: string;
  role: "operator" | "supervisor" | "admin";
  createdAt?: string;
}

export default function AdminUsersDashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [selectedUser, setSelectedUser] = useState<User | null>(null)


  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await getAdminUsersDashboard();

        if (response.success) {
          setUsers(response.data.users);
        }
      } catch (err: any) {
        setError(err.message || "Could not fetch users from the database.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Filter users by search input and selected role
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getRoleBadgeStyle = (role: User["role"]) => {
    switch (role) {
      case "admin":
        return "bg-purple-50 text-purple-700 ring-1 ring-inset ring-purple-600/20";
      case "supervisor":
        return "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20";
      default:
        return "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20";
    }
  };

  const handleCick = (user: User) => {
    setSelectedUser(user)
  }

  const handleUserDeleted = (deletedUserId: string) => {
    setUsers((prevUsers) => prevUsers.filter((u) => u._id !== deletedUserId));
    setSelectedUser(null); // Ensure selectedUser is cleared
  };


  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header & Controls */}
      <div className="sm:flex sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            User Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View all registered system operators, supervisors, and administrators.
          </p>
        </div>

        {/* Search & Role Filter */}
        <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Search username or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 capitalize"
          >
            <option value="all">All Roles ({users.length})</option>
            <option value="admin">Admin</option>
            <option value="supervisor">Supervisor</option>
            <option value="operator">Operator</option>
          </select>

          {/* Add new users */}
          <Link to={'/register'} className="bg-slate-900 text-white text-center px-2 py-1.5 rounded-lg cursor-pointer ">
            Add User
          </Link>

        </div>


      </div>


      {/* Error State */}
      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
          <span className="font-semibold">Error:</span> {error}
        </div>
      )}

      {/* Table Card */}
      <div className="bg-white shadow-xs ring-1 ring-slate-200/80 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left">
            <thead className="bg-slate-900 text-slate-300">
              <tr>
                <th className="py-3.5 pl-6 pr-3 text-[11px] font-semibold uppercase tracking-wider">
                  User ID
                </th>
                <th className="py-3.5 px-4 text-[11px] font-semibold uppercase tracking-wider">
                  User
                </th>
                <th className="py-3.5 px-4 text-[11px] font-semibold uppercase tracking-wider">
                  Role
                </th>
                <th className="py-3.5 pl-4 pr-6 text-[11px] font-semibold uppercase tracking-wider text-right">
                  Joined Date
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 bg-white text-sm">
              {loading ? (
                // Skeleton Loader Rows (matching new column order)
                Array.from({ length: 5 }).map((_, idx) => (
                  <tr key={idx} className="animate-pulse">
                    <td className="py-4 pl-6 pr-3">
                      <div className="h-5 w-20 bg-slate-100 rounded-md" />
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-slate-200" />
                        <div className="space-y-2">
                          <div className="h-3.5 w-28 bg-slate-200 rounded" />
                          <div className="h-3 w-40 bg-slate-100 rounded" />
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="h-5 w-20 bg-slate-200 rounded-md" />
                    </td>
                    <td className="py-4 pl-4 pr-6 text-right">
                      <div className="h-3.5 w-24 bg-slate-200 rounded ml-auto" />
                    </td>
                  </tr>
                ))
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center">
                    <p className="text-slate-600 font-medium">No matching users found</p>
                    <p className="text-slate-400 text-xs mt-1">
                      Try adjusting your search or role filter.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr
                    onClick={() => handleCick(user)}
                    key={user._id}
                    className="group hover:bg-slate-50 cursor-pointer transition-colors duration-150"
                  >
                    {/* 1. User ID Chip */}
                    <td className="py-4 pl-6 pr-3 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-1 rounded-md bg-slate-100 text-slate-600 font-mono text-xs border border-slate-200/80 group-hover:border-slate-300 transition-colors">
                        #{user._id.slice(-6)}
                      </span>
                    </td>

                    {/* 2. Initial Badge + Username + Email */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-3.5">
                        <div className="h-9 w-9 rounded-lg bg-slate-900 text-white font-semibold text-xs flex items-center justify-center uppercase shrink-0 shadow-xs">
                          {user.username.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900">
                            {user.username}
                          </div>
                          <div className="text-slate-500 text-xs">
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* 3. Role Badge */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium capitalize ${getRoleBadgeStyle(
                          user.role
                        )}`}
                      >
                        {user.role}
                      </span>
                    </td>

                    {/* 4. Joined Date */}
                    <td className="py-4 pl-4 pr-6 whitespace-nowrap text-right text-slate-500 text-xs font-medium">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })
                        : "N/A"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>


        {/* Table Footer */}
        {!loading && (
          <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>
              Showing <strong className="text-slate-700">{filteredUsers.length}</strong> of{" "}
              <strong className="text-slate-700">{users.length}</strong> users
            </span>
          </div>
        )}
      </div>

      {selectedUser && (
        <AdminUserRoleProfile
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
          onRoleUpdated={(updatedUser) => {
            setUsers((prev) =>
              prev.map((u) => (u._id === updatedUser._id ? updatedUser : u))
            );
            setSelectedUser(updatedUser);
          }}
          onUserDeleted={handleUserDeleted}
        />
      )}


    </div>
  );
}







// -------------------------------------------------------------------------------------------------------------------------------------------------------

// import { useEffect, useState } from "react";
// import { getAdminUsersDashboard } from "../services/api";
// import { postModifyUserRole } from "../services/api";

// interface User {
//   _id: string;
//   username: string;
//   email: string;
//   role: "operator" | "supervisor" | "admin";
//   createdAt?: string;
// }

// export default function AdminUsersDashboard() {
//   const [users, setUsers] = useState<User[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const [searchTerm, setSearchTerm] = useState<string>("");
//   const [roleFilter, setRoleFilter] = useState<string>("all");

//   const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         setLoading(true);
//         const response = await getAdminUsersDashboard();

//         if (response.success) {
//           setUsers(response.data.users);
//         }
//       } catch (err: any) {
//         setError(err.message || "Could not fetch users from the database.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUsers();
//   }, []);

//   // Filter users by search input and selected role
//   const filteredUsers = users.filter((user) => {
//     const matchesSearch =
//       user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       user.email.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesRole = roleFilter === "all" || user.role === roleFilter;
//     return matchesSearch && matchesRole;
//   });

//   const getRoleBadgeStyle = (role: User["role"]) => {
//     switch (role) {
//       case "admin":
//         return "bg-purple-50 text-purple-700 ring-1 ring-inset ring-purple-600/20";
//       case "supervisor":
//         return "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20";
//       default:
//         return "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20";
//     }
//   };

//   const handleUserRoleChange = async (
//     userId: string,
//     newRole: User["role"],
//   ) => {
//     if (newRole === "admin") {
//       const confirmed = window.confirm(`Are you sure you want to promote this user to Admin ? once promoted role cannot be changed later.`)
//       if (!confirmed) return;
//     }

//     try {
//       setUpdatingUserId(userId);
//       setError(null);

//       const response = await postModifyUserRole(userId, newRole)

//       if (response.success) {
//         setUsers((prevUser) => prevUser.map((u) => (u._id === userId ? { ...u, role: newRole } : u)))
//       }
//     } catch (error: any) {
//       setError(error.message || "Failed to update user role.");
//     } finally {
//       setUpdatingUserId(null)
//     }

//   }

//   return (
//     <div className="p-6 max-w-7xl mx-auto">
//       {/* Header & Controls */}
//       <div className="sm:flex sm:items-center sm:justify-between mb-6">
//         <div>
//           <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
//             User Management
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             View all registered system operators, supervisors, and administrators.
//           </p>
//         </div>

//         {/* Search & Role Filter */}
//         <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
//           <input
//             type="text"
//             placeholder="Search username or email..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//           />

//           <select
//             value={roleFilter}
//             onChange={(e) => setRoleFilter(e.target.value)}
//             className="px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 capitalize"
//           >
//             <option value="all">All Roles ({users.length})</option>
//             <option value="admin">Admin</option>
//             <option value="supervisor">Supervisor</option>
//             <option value="operator">Operator</option>
//           </select>
//         </div>
//       </div>

//       {/* Error State */}
//       {error && (
//         <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
//           <span className="font-semibold">Error:</span> {error}
//         </div>
//       )}

//       {/* Table Card */}
//       <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-slate-200 text-left">
//             <thead className="bg-slate-50">
//               <tr>
//                 <th className="py-3.5 pl-6 pr-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                   User
//                 </th>
//                 <th className="py-3.5 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                   Role
//                 </th>
//                 <th className="py-3.5 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
//                   User ID
//                 </th>
//                 <th className="py-3.5 pl-4 pr-6 text-xs font-semibold uppercase tracking-wider text-slate-500 text-right">
//                   Joined Date
//                 </th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-slate-100 bg-white text-sm">
//               {loading ? (
//                 // Skeleton Loader Rows
//                 Array.from({ length: 5 }).map((_, idx) => (
//                   <tr key={idx} className="animate-pulse">
//                     <td className="py-4 pl-6 pr-3">
//                       <div className="flex items-center gap-3">
//                         <div className="h-9 w-9 rounded-full bg-slate-200" />
//                         <div className="space-y-2">
//                           <div className="h-3.5 w-28 bg-slate-200 rounded" />
//                           <div className="h-3 w-40 bg-slate-100 rounded" />
//                         </div>
//                       </div>
//                     </td>
//                     <td className="py-4 px-4">
//                       <div className="h-5 w-20 bg-slate-200 rounded-full" />
//                     </td>
//                     <td className="py-4 px-4">
//                       <div className="h-3.5 w-24 bg-slate-100 rounded" />
//                     </td>
//                     <td className="py-4 pl-4 pr-6 text-right">
//                       <div className="h-3.5 w-20 bg-slate-200 rounded ml-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : filteredUsers.length === 0 ? (
//                 <tr>
//                   <td colSpan={4} className="py-12 text-center">
//                     <p className="text-slate-600 font-medium">No matching users found</p>
//                     <p className="text-slate-400 text-xs mt-1">
//                       Try adjusting your search or role filter.
//                     </p>
//                   </td>
//                 </tr>
//               ) : (
//                 filteredUsers.map((user) => (
//                   <tr
//                     key={user._id}
//                     className="hover:bg-slate-50/80 transition-colors duration-150"
//                   >
//                     {/* Avatar + Username + Email */}
//                     <td className="py-4 pl-6 pr-3 whitespace-nowrap">
//                       <div className="flex items-center gap-3.5">
//                         <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 font-bold text-sm flex items-center justify-center uppercase shrink-0">
//                           {user.username.charAt(0)}
//                         </div>
//                         <div>
//                           <div className="font-semibold text-slate-900">
//                             {user.username}
//                           </div>
//                           <div className="text-slate-500 text-xs">
//                             {user.email}
//                           </div>
//                         </div>
//                       </div>
//                     </td>

//                     {/* Role Badge (Locked for Admin) or Interactive Dropdown */}
//                     <td className="py-4 px-4 whitespace-nowrap">
//                       {user.role === "admin" ? (
//                         <span
//                           title="Admin roles cannot be modified"
//                           className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getRoleBadgeStyle(
//                             user.role
//                           )}`}
//                         >
//                           {user.role}
//                         </span>
//                       ) : (
//                         <select
//                           value={user.role}
//                           disabled={updatingUserId === user._id}
//                           onChange={(e) =>
//                             handleUserRoleChange(
//                               user._id,
//                               e.target.value as User["role"],
//                             )
//                           }
//                           className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed ${getRoleBadgeStyle(
//                             user.role
//                           )}`}
//                         >
//                           <option value="operator" className="bg-white text-slate-900">
//                             Operator
//                           </option>
//                           <option value="supervisor" className="bg-white text-slate-900">
//                             Supervisor
//                           </option>
//                           <option value="admin" className="bg-white text-slate-900">
//                             Admin
//                           </option>
//                         </select>
//                       )}
//                     </td>


//                     {/* Truncated Mongo ID */}
//                     <td className="py-4 px-4 whitespace-nowrap font-mono text-xs text-slate-400">
//                       #{user._id.slice(-6)}
//                     </td>

//                     {/* Formatted Date */}
//                     <td className="py-4 pl-4 pr-6 whitespace-nowrap text-right text-slate-500 text-xs">
//                       {user.createdAt
//                         ? new Date(user.createdAt).toLocaleDateString("en-US", {
//                           year: "numeric",
//                           month: "short",
//                           day: "numeric",
//                         })
//                         : "N/A"}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Table Footer */}
//         {!loading && (
//           <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
//             <span>
//               Showing <strong className="text-slate-700">{filteredUsers.length}</strong> of{" "}
//               <strong className="text-slate-700">{users.length}</strong> users
//             </span>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


