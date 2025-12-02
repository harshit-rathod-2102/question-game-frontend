import { useNavigate } from "react-router-dom";
import { type userStoreType, useUserStore } from "@/store/user";
import { RouteConstants } from "@/routes/RouteConstants";
import { logoutHandler } from "@/api/auth";
import { showToast } from "@/utils/toast/showToast";
import { ToastConstants } from "@/utils/constants";
import { getImageUrl } from "@/utils/getImageUrl";

function Home() {
  const navigate = useNavigate();
  const { userDetails, clearUserDetails } = useUserStore(
    (state: userStoreType) => state
  );

  const handleStartGame = () => {
    navigate(RouteConstants.GAME.PLAY);
  };

  const handleLogout = async () => {
    try {
      if (userDetails?.id) {
        await logoutHandler(userDetails.id);
      }
      clearUserDetails();
      showToast(ToastConstants.SUCCESS, "Logged out successfully");
      navigate(RouteConstants.AUTH.LOGIN);
    } catch (error) {
      console.error("Logout failed:", error);
      clearUserDetails();
      navigate(RouteConstants.AUTH.LOGIN);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Not provided";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getInitials = () => {
    if (userDetails?.firstName && userDetails?.lastName) {
      return `${userDetails.firstName[0]}${userDetails.lastName[0]}`.toUpperCase();
    }
    if (userDetails?.name) {
      const parts = userDetails.name.split(" ");
      return parts.length > 1
        ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
        : parts[0].slice(0, 2).toUpperCase();
    }
    return "U";
  };

  const profileImageUrl = getImageUrl(userDetails?.profilePicture) || getImageUrl(userDetails?.image);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">MathQuest</h1>
          <button
            onClick={handleLogout}
            className="text-gray-600 hover:text-gray-900"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Profile Card */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Profile</h2>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden">
                {profileImageUrl ? (
                  <img
                    src={profileImageUrl}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xl font-bold text-blue-600">{getInitials()}</span>
                )}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">
                  {userDetails?.firstName && userDetails?.lastName
                    ? `${userDetails.firstName} ${userDetails.lastName}`
                    : userDetails?.name || "Player"}
                </h3>
                <p className="text-gray-600 text-sm">{userDetails?.email}</p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Phone</span>
                <span className="text-gray-900">{userDetails?.phoneNumber || "Not provided"}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Birthdate</span>
                <span className="text-gray-900">{formatDate(userDetails?.birthdate)}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Role</span>
                <span className="text-gray-900 capitalize">{userDetails?.role || "Player"}</span>
              </div>
            </div>
          </div>

          {/* Game Card */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Math Quiz Game</h2>

            <p className="text-gray-600 mb-6">
              Test your math skills with 10 random equations. You have 30 seconds for each question!
            </p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-3 bg-gray-50 rounded">
                <div className="text-2xl font-bold text-gray-900">10</div>
                <div className="text-xs text-gray-600">Questions</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded">
                <div className="text-2xl font-bold text-gray-900">30s</div>
                <div className="text-xs text-gray-600">Per Question</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded">
                <div className="text-lg font-bold text-gray-900">+ - × ÷</div>
                <div className="text-xs text-gray-600">Operations</div>
              </div>
            </div>

            <button
              onClick={handleStartGame}
              className="w-full py-3 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
            >
              Start Game
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;
