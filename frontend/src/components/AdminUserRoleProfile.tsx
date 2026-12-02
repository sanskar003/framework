import { useState } from "react";
import { deleteUser, postModifyUserRole } from "../services/api";

interface User {
  _id: string;
  username: string;
  email: string;
  role: "operator" | "supervisor" | "admin";
  createdAt?: string;
}

interface AdminUserRoleProfileProps {
  user: User;
  onClose: () => void;
  onRoleUpdated: (updatedUser: User) => void;
  onUserDeleted: (userId: string) => void;
}

export const AdminUserRoleProfile = ({
  user,
  onClose,
  onRoleUpdated,
  onUserDeleted,
}: AdminUserRoleProfileProps) => {
  const [selectedRole, setSelectedRole] = useState<User["role"]>(user.role);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [confirmDelete, setConfirmDelete] = useState<boolean>(false);

  const isBusy = isSaving || isDeleting;

  const handleSaveRole = async () => {
    try {
      setIsSaving(true);
      setError(null);

      const response = await postModifyUserRole(user._id, selectedRole);

      if (response.success) {
        onRoleUpdated(response.data);
      }
    } catch (err: any) {
      setError(err.message || "Failed to update user role.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    // 1st click: arm confirmation state & show warning message
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }

    // 2nd click: execute deletion
    try {
      setIsDeleting(true);
      setError(null);

      const response = await deleteUser(userId);

      if (response.success) {
        onUserDeleted(userId);
        onClose();
      }
    } catch (err: any) {
      setError(err.message || "Failed to delete user.");
      setConfirmDelete(false);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      onClick={() => !isBusy && onClose()}
    >
      <div
        className="bg-white rounded-2xl shadow-xl ring-1 ring-slate-200 max-w-md w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-slate-900 px-6 py-5 flex items-center justify-between text-white">
          <div className="flex items-center gap-3.5">
            <div className="h-11 w-11 rounded-lg bg-white/10 text-white font-bold text-base flex items-center justify-center uppercase">
              {user.username.charAt(0)}
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">
                {user.username}
              </h2>
              <p className="text-xs text-slate-400">{user.email}</p>
            </div>
          </div>

          <button
            type="button"
            disabled={isBusy}
            onClick={onClose}
            className="text-slate-400 hover:text-white text-sm px-2 py-1 rounded-lg hover:bg-white/10 cursor-pointer disabled:opacity-40"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 text-xs">
          {/* Error Banner inside Modal */}
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700">
              <span className="font-semibold">Error:</span> {error}
            </div>
          )}

          {/* User Info Box */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-3">
            <div>
              <span className="text-slate-400 uppercase tracking-wider font-semibold block mb-1 text-[10px]">
                Complete User ID
              </span>
              <span className="font-mono text-slate-800 break-all select-all">
                {user._id}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200/70">
              <div>
                <span className="text-slate-400 uppercase tracking-wider font-semibold block mb-1 text-[10px]">
                  Current Role
                </span>
                <span className="font-semibold text-slate-800 capitalize">
                  {user.role}
                </span>
              </div>

              <div>
                <span className="text-slate-400 uppercase tracking-wider font-semibold block mb-1 text-[10px]">
                  Joined Date
                </span>
                <span className="font-medium text-slate-800">
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })
                    : "N/A"}
                </span>
              </div>
            </div>
          </div>

          {/* Neat Row of Role Options */}
          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Modify Role
            </label>

            {user.role === "admin" ? (
              <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-800">
                This user is an <strong>Administrator</strong>. Admin roles are locked and cannot be modified.
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {(["operator", "supervisor", "admin"] as const).map((roleOption) => {
                  const isSelected = selectedRole === roleOption;
                  return (
                    <button
                      key={roleOption}
                      type="button"
                      disabled={isBusy}
                      onClick={() => setSelectedRole(roleOption)}
                      className={`py-2.5 px-3 rounded-xl border text-center font-semibold capitalize transition-all cursor-pointer ${
                        isSelected
                          ? "border-slate-900 bg-slate-900 text-white shadow-xs"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {roleOption}
                    </button>
                  );
                })}
              </div>
            )}

            {selectedRole === "admin" && user.role !== "admin" && (
              <p className="mt-2.5 text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                Warning: Promoting to <strong>Admin</strong> is permanent and locks future role edits.
              </p>
            )}
          </div>

          {/* Inline Delete Confirmation Message */}
          {confirmDelete && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800">
              Are you sure you want to permanently delete{" "}
              <strong>{user.username}</strong>?{" "} 
              This action cannot be undone,{" "}
              Click{" "}
              <strong>Confirm Delete</strong> below to proceed.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2.5">
          {/* Left side: Two-click Delete (hidden for admin accounts) */}
          <div>
            {user.role !== "admin" && (
              <button
                type="button"
                disabled={isBusy}
                onClick={() => handleDeleteUser(user._id)}
                onBlur={() => !isDeleting && setConfirmDelete(false)}
                className={`px-3.5 py-2 text-xs font-semibold text-white rounded-lg transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                  confirmDelete
                    ? "bg-red-700 ring-2 ring-red-400"
                    : "bg-red-500 hover:bg-red-600"
                }`}
              >
                {isDeleting
                  ? "Deleting..."
                  : confirmDelete
                  ? "Confirm Delete"
                  : "Delete User"}
              </button>
            )}
          </div>

          {/* Right side: Cancel & Save Role */}
          <div className="flex gap-2.5">
            <button
              type="button"
              disabled={isBusy}
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 cursor-pointer disabled:opacity-40"
            >
              {user.role === "admin" ? "Close" : "Cancel"}
            </button>

            {user.role !== "admin" && (
              <button
                type="button"
                disabled={isBusy || selectedRole === user.role}
                onClick={handleSaveRole}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSaving ? "Saving..." : "Save Role"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};














// import { useState } from "react";
// import { deleteUser, postModifyUserRole } from "../services/api";

// interface User {
//   _id: string;
//   username: string;
//   email: string;
//   role: "operator" | "supervisor" | "admin";
//   createdAt?: string;
// }

// interface AdminUserRoleProfileProps {
//   user: User;
//   onClose: () => void;
//   onRoleUpdated: (updatedUser: User) => void;
//   onUserDeleted: (userId: string) => void;
// }

// export const AdminUserRoleProfile = ({
//   user,
//   onClose,
//   onRoleUpdated,
//   onUserDeleted
// }: AdminUserRoleProfileProps) => {
//   const [selectedRole, setSelectedRole] = useState<User["role"]>(user.role);
//   const [isSaving, setIsSaving] = useState<boolean>(false);
//   const [error, setError] = useState<string | null>(null);
//   const [isDeleting, setIsDeleting] = useState<boolean>(false);

//   const handleSaveRole = async () => {
//     try {
//       setIsSaving(true);
//       setError(null);

//       const response = await postModifyUserRole(user._id, selectedRole);

//       if (response.success) {
//         // Tell the parent dashboard to update this user in the table
//         onRoleUpdated(response.data);
//       }
//     } catch (err: any) {
//       setError(err.message || "Failed to update user role.");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleDeleteUser = async (userId: string) => {
//      try {
//       setIsDeleting(true);
//       setError(null);

//       const response = await deleteUser(userId);

//       if (response.success) {
//         onUserDeleted(userId); // Tell parent to remove from table
//         onClose();             // Close the profile modal/drawer
//       }
//     } catch (err: any) {
//       setError(err.message || "Failed to delete user.");
//     } finally {
//       setIsDeleting(false);
//     }
//   }

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
//       onClick={() => !isSaving && onClose()}
//     >
//       <div
//         className="bg-white rounded-2xl shadow-xl ring-1 ring-slate-200 max-w-md w-full overflow-hidden"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* Top Header */}
//         <div className="bg-slate-900 px-6 py-5 flex items-center justify-between text-white">
//           <div className="flex items-center gap-3.5">
//             <div className="h-11 w-11 rounded-lg bg-white/10 text-white font-bold text-base flex items-center justify-center uppercase">
//               {user.username.charAt(0)}
//             </div>
//             <div>
//               <h2 className="text-base font-bold tracking-tight">
//                 {user.username}
//               </h2>
//               <p className="text-xs text-slate-400">{user.email}</p>
//             </div>
//           </div>

//           <button
//             type="button"
//             disabled={isSaving}
//             onClick={onClose}
//             className="text-slate-400 hover:text-white text-sm px-2 py-1 rounded-lg hover:bg-white/10 cursor-pointer"
//           >
//             ✕
//           </button>
//         </div>

//         {/* Body */}
//         <div className="p-6 space-y-5 text-xs">
//           {/* Error Banner inside Modal */}
//           {error && (
//             <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700">
//               <span className="font-semibold">Error:</span> {error}
//             </div>
//           )}

//           {/* User Info Box */}
//           <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-3">
//             <div>
//               <span className="text-slate-400 uppercase tracking-wider font-semibold block mb-1 text-[10px]">
//                 Complete User ID
//               </span>
//               <span className="font-mono text-slate-800 break-all select-all">
//                 {user._id}
//               </span>
//             </div>

//             <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200/70">
//               <div>
//                 <span className="text-slate-400 uppercase tracking-wider font-semibold block mb-1 text-[10px]">
//                   Current Role
//                 </span>
//                 <span className="font-semibold text-slate-800 capitalize">
//                   {user.role}
//                 </span>
//               </div>

//               <div>
//                 <span className="text-slate-400 uppercase tracking-wider font-semibold block mb-1 text-[10px]">
//                   Joined Date
//                 </span>
//                 <span className="font-medium text-slate-800">
//                   {user.createdAt
//                     ? new Date(user.createdAt).toLocaleDateString("en-US", {
//                       year: "numeric",
//                       month: "short",
//                       day: "numeric",
//                     })
//                     : "N/A"}
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Neat Row of Role Options */}
//           <div>
//             <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
//               Modify Role
//             </label>

//             {user.role === "admin" ? (
//               <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-800">
//                 This user is an <strong>Administrator</strong>. Admin roles are locked and cannot be modified.
//               </div>
//             ) : (
//               <div className="grid grid-cols-3 gap-2">
//                 {(["operator", "supervisor", "admin"] as const).map((roleOption) => {
//                   const isSelected = selectedRole === roleOption;
//                   return (
//                     <button
//                       key={roleOption}
//                       type="button"
//                       disabled={isSaving}
//                       onClick={() => setSelectedRole(roleOption)}
//                       className={`py-2.5 px-3 rounded-xl border text-center font-semibold capitalize transition-all cursor-pointer ${isSelected
//                           ? "border-slate-900 bg-slate-900 text-white shadow-xs"
//                           : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
//                         }`}
//                     >
//                       {roleOption}
//                     </button>
//                   );
//                 })}
//               </div>
//             )}

//             {selectedRole === "admin" && user.role !== "admin" && (
//               <p className="mt-2.5 text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
//                 Warning: Promoting to <strong>Admin</strong> is permanent and locks future role edits.
//               </p>
//             )}
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-between gap-2.5">
//           <button
//             type="button"
//             disabled={isDeleting}
//             onClick={() => handleDeleteUser(user._id)}
//             className="px-4 py-2 text-xs font-semibold text-stone-100 bg-red-400 border border-slate-300 rounded-lg hover:bg-red-500 cursor-pointer"
//           >
//             {isDeleting ? "Deleting..." : "Delete user"}
//           </button>
//           <div className="flex gap-3">
//             <button
//               type="button"
//               disabled={isSaving}
//               onClick={onClose}
//               className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 cursor-pointer"
//             >
//               {user.role === "admin" ? "Close" : "Cancel"}
//             </button>

//             {user.role !== "admin" && (
//               <button
//                 type="button"
//                 disabled={isSaving || selectedRole === user.role}
//                 onClick={handleSaveRole}
//                 className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
//               >
//                 {isSaving ? "Saving..." : "Save Role"}
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
