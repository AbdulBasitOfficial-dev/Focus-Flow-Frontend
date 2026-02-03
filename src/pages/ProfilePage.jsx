import { useState } from "react";
import {
  User,
  Mail,
  Save,
  AlertCircle,
  CheckCircle2,
  LogOut,
  Shield,
  Edit2,
  Check,
  ImageIcon,
} from "lucide-react";
import MainLayout from "../components/layout/MainLayout";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Badge,
  Button,
} from "../components/ui";
import { useAuth } from "../store/AuthContext";
import { useNavigate } from "react-router-dom";
import { useAvatar, AVATAR_OPTIONS } from "../hooks/useAvatar";

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  const { selectedAvatar, currentAvatar, changeAvatar } = useAvatar();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [showAvatarSelector, setShowAvatarSelector] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsSaving(true);

    try {
      const result = await updateProfile({
        name: formData.name,
      });

      if (result.success) {
        setSuccess("Profile updated successfully!");
        setIsEditing(false);
      } else {
        setError(result.error || "Failed to update profile");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const cancelEdit = () => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
    });
    setIsEditing(false);
    setError("");
  };

  const handleAvatarSelect = (avatarId) => {
    changeAvatar(avatarId);
    setShowAvatarSelector(false);
    setSuccess("Avatar updated successfully!");
    setTimeout(() => setSuccess(""), 3000);
  };

  // Render avatar display
  const renderAvatar = (size = "large") => {
    const sizeClasses = {
      large: "w-24 h-24 text-4xl",
      medium: "w-16 h-16 text-2xl",
      small: "w-8 h-8 text-xs",
    };

    if (currentAvatar.src) {
      return (
        <img
          src={currentAvatar.src}
          alt={`${currentAvatar.label} avatar`}
          className={`${sizeClasses[size]} rounded-full object-cover shadow-xl`}
          style={{ boxShadow: "0 10px 40px -10px rgba(99, 102, 241, 0.4)" }}
        />
      );
    }

    return (
      <div
        className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${currentAvatar.bgGradient} flex items-center justify-center text-white font-black shadow-xl`}
        style={{ boxShadow: "0 10px 40px -10px rgba(99, 102, 241, 0.4)" }}
      >
        {user?.name?.charAt(0).toUpperCase() || "U"}
      </div>
    );
  };

  return (
    <MainLayout>
      <div className="space-y-8 animate-fade-in pb-12 max-w-3xl mx-auto">
        {/* Header Section */}
        <div className="text-center">
          {/* Avatar with edit button */}
          <div className="relative inline-block mb-4">
            {renderAvatar("large")}
            <button
              onClick={() => setShowAvatarSelector(true)}
              className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center text-indigo-600 hover:bg-indigo-50 transition-colors border border-slate-200"
              aria-label="Change avatar"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
          <h1
            className="text-3xl font-black tracking-tight"
            style={{ color: "var(--color-text-primary)" }}
          >
            {user?.name || "User"}
          </h1>
          <p style={{ color: "var(--color-text-tertiary)" }} className="mt-1">
            {user?.email}
          </p>
          <Badge
            variant={user?.role === "admin" ? "warning" : "primary"}
            className="mt-3"
          >
            <Shield className="w-3 h-3 mr-1" />
            {user?.role === "admin" ? "Administrator" : "Member"}
          </Badge>
        </div>

        {/* Avatar Selector Modal */}
        {showAvatarSelector && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setShowAvatarSelector(false)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />

            {/* Modal */}
            <Card
              className="relative w-full max-w-md animate-fade-in"
              onClick={(e) => e.stopPropagation()}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-indigo-500" />
                  Choose Your Avatar
                </CardTitle>
              </CardHeader>
              <CardBody>
                <p
                  className="text-sm mb-6"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  Select an avatar to personalize your profile. This will be
                  displayed across the app.
                </p>

                <div
                  className="grid grid-cols-3 gap-4"
                  role="radiogroup"
                  aria-label="Avatar selection"
                >
                  {AVATAR_OPTIONS.map((avatar) => {
                    const isSelected = selectedAvatar === avatar.id;
                    return (
                      <button
                        key={avatar.id}
                        onClick={() => handleAvatarSelect(avatar.id)}
                        className={`relative flex flex-col items-center gap-3 p-4 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
                          isSelected
                            ? "ring-2 ring-indigo-500 ring-offset-2"
                            : ""
                        }`}
                        style={{
                          backgroundColor: isSelected
                            ? "var(--color-bg-tertiary)"
                            : "var(--color-bg-secondary)",
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.backgroundColor =
                              "var(--color-bg-tertiary)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.backgroundColor =
                              "var(--color-bg-secondary)";
                          }
                        }}
                        aria-label={`Select ${avatar.label} avatar`}
                        aria-pressed={isSelected}
                        role="radio"
                        aria-checked={isSelected}
                      >
                        {/* Avatar Preview */}
                        <div className="relative">
                          {avatar.src ? (
                            <img
                              src={avatar.src}
                              alt={`${avatar.label} avatar`}
                              className="w-16 h-16 rounded-full object-cover shadow-md"
                            />
                          ) : (
                            <div
                              className={`w-16 h-16 rounded-full bg-gradient-to-br ${avatar.bgGradient} flex items-center justify-center text-white text-2xl font-black shadow-md`}
                            >
                              {user?.name?.charAt(0).toUpperCase() || "U"}
                            </div>
                          )}

                          {/* Selected indicator */}
                          {isSelected && (
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center text-white shadow-md">
                              <Check className="w-4 h-4" />
                            </div>
                          )}
                        </div>

                        {/* Label */}
                        <span
                          className={`text-sm font-medium ${
                            isSelected ? "text-indigo-600" : ""
                          }`}
                          style={
                            !isSelected
                              ? { color: "var(--color-text-secondary)" }
                              : {}
                          }
                        >
                          {avatar.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div
                  className="flex justify-end mt-6 pt-4"
                  style={{ borderTop: "1px solid var(--color-border-primary)" }}
                >
                  <Button
                    variant="ghost"
                    onClick={() => setShowAvatarSelector(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        )}

        {/* Alerts */}
        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-600 px-4 py-3 rounded-xl flex items-center gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {success && (
          <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 px-4 py-3 rounded-xl flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm font-medium">{success}</p>
          </div>
        )}

        {/* Avatar Selection Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-indigo-500" />
              Profile Avatar
            </CardTitle>
          </CardHeader>
          <CardBody>
            <div className="flex items-center gap-6">
              {/* Current Avatar */}
              <div className="flex-shrink-0">{renderAvatar("medium")}</div>

              {/* Avatar Info */}
              <div className="flex-1">
                <p
                  className="font-semibold"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {currentAvatar.label} Avatar
                </p>
                <p
                  className="text-sm mt-1"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  Click the button to change your profile picture.
                </p>
              </div>

              {/* Change Button */}
              <Button
                variant="secondary"
                onClick={() => setShowAvatarSelector(true)}
                icon={<Edit2 className="w-4 h-4" />}
              >
                Change
              </Button>
            </div>
          </CardBody>
        </Card>

        {/* Profile Information Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Profile Information</CardTitle>
            {!isEditing && (
              <Button
                variant="ghost"
                size="small"
                onClick={() => setIsEditing(true)}
                icon={<Edit2 className="w-4 h-4" />}
              >
                Edit
              </Button>
            )}
          </CardHeader>
          <CardBody>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold mb-2"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User
                      className="h-5 w-5"
                      style={{ color: "var(--color-text-muted)" }}
                    />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="block w-full pl-10 pr-3 py-2.5 rounded-lg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    style={{
                      backgroundColor: !isEditing
                        ? "var(--color-bg-tertiary)"
                        : "var(--color-bg-secondary)",
                      border: "1px solid var(--color-border-primary)",
                      color: "var(--color-text-primary)",
                      cursor: !isEditing ? "not-allowed" : "text",
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold mb-2"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail
                      className="h-5 w-5"
                      style={{ color: "var(--color-text-muted)" }}
                    />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    disabled
                    className="block w-full pl-10 pr-3 py-2.5 rounded-lg text-sm cursor-not-allowed"
                    style={{
                      backgroundColor: "var(--color-bg-tertiary)",
                      border: "1px solid var(--color-border-primary)",
                      color: "var(--color-text-muted)",
                    }}
                  />
                </div>
                <p
                  className="text-xs mt-1 ml-1"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Email cannot be changed
                </p>
              </div>

              {isEditing && (
                <div className="flex items-center gap-3 pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    loading={isSaving}
                    icon={<Save className="w-4 h-4" />}
                  >
                    Save Changes
                  </Button>
                  <Button type="button" variant="ghost" onClick={cancelEdit}>
                    Cancel
                  </Button>
                </div>
              )}
            </form>
          </CardBody>
        </Card>

        {/* Account Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-2 gap-4">
              <div
                className="p-4 rounded-xl"
                style={{ backgroundColor: "var(--color-bg-tertiary)" }}
              >
                <p
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Member Since
                </p>
                <p
                  className="text-lg font-bold mt-1"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })
                    : "N/A"}
                </p>
              </div>
              <div
                className="p-4 rounded-xl"
                style={{ backgroundColor: "var(--color-bg-tertiary)" }}
              >
                <p
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Account Status
                </p>
                <p className="text-lg font-bold text-emerald-600 mt-1">
                  Active
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Danger Zone */}
        <Card className="border-rose-100">
          <CardHeader>
            <CardTitle className="text-rose-600">Danger Zone</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <p
                  className="font-semibold"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  Sign out
                </p>
                <p
                  className="text-sm"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  End your current session
                </p>
              </div>
              <Button
                variant="ghost"
                onClick={handleLogout}
                icon={<LogOut className="w-4 h-4" />}
                className="text-rose-600 hover:bg-rose-50"
              >
                Sign Out
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>
    </MainLayout>
  );
}
