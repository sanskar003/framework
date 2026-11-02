import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function Profile() {
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  const handleLogout = async () => {
    logout();
    navigate("/");
  };

  // Get initials for the avatar placeholder
  const getInitials = (name: string) => {
    return name ? name.charAt(0).toUpperCase() : "U";
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
        
        {user ? (
          <div className="flex flex-col items-center text-center">
            {/* Avatar Section */}
            <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mb-4 shadow-inner">
              {getInitials(user.username)}
            </div>

            {/* Profile Title */}
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Account Profile</h1>
            <p className="text-sm text-gray-500 mb-6">Manage your account details</p>

            {/* Info List */}
            <div className="w-full space-y-4 mb-8 text-left">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  Username
                </span>
                <span className="text-gray-800 font-medium">{user.username}</span>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  Email Address
                </span>
                {user.email ? (
                  <span className="text-gray-800 font-medium">{user.email}</span>
                ) : (
                  <span className="text-gray-700 text-sm">no email added</span>
                )}
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="w-full py-3 px-4 bg-red-100 hover:bg-red-200 text-red-600 font-semibold rounded-xl transition-colors cursor-pointer text-center"
            >
              Sign Out
            </button>
          </div>
        ) : (
          /* Logged Out / Restricted State */
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-4">
              🔒
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Sign In or Register</h2>
            <p className="text-sm text-gray-500 mb-6">
              Please sign in to view your profile dashboard.
            </p>
            <Link
              to="/login"
              className="inline-block w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-sm transition-colors text-center"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="mt-4 inline-block w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-sm transition-colors text-center"
            >
              Register
            </Link>
          </div>
        )}
        
      </div>
    </div>
  );
}
