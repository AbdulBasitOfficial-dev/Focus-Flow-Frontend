import { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Save,
  AlertCircle,
  CheckCircle2,
  LogOut,
  Shield,
  Edit2,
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

export default function ProfilePage() {
  const { user, updateProfile, logout, isLoading } = useAuth();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSaving, setIsSaving] = useState(false);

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

  return (
    <MainLayout>
      <div className="space-y-8 animate-fade-in pb-12 max-w-3xl mx-auto">
        {/* Header Section */}
        <div className="text-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-4xl font-black mx-auto mb-4 shadow-xl shadow-indigo-200">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            {user?.name || "User"}
          </h1>
          <p className="text-slate-500 mt-1">{user?.email}</p>
          <Badge
            variant={user?.role === "admin" ? "warning" : "primary"}
            className="mt-3"
          >
            <Shield className="w-3 h-3 mr-1" />
            {user?.role === "admin" ? "Administrator" : "Member"}
          </Badge>
        </div>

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
                  className="block text-sm font-semibold text-slate-700 mb-2"
                >
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={`block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm ${
                      !isEditing ? "bg-slate-50 cursor-not-allowed" : "bg-white"
                    }`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-slate-700 mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    disabled
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-500 cursor-not-allowed sm:text-sm"
                  />
                </div>
                <p className="text-xs text-slate-400 mt-1 ml-1">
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
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Member Since
                </p>
                <p className="text-lg font-bold text-slate-900 mt-1">
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })
                    : "N/A"}
                </p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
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
                <p className="font-semibold text-slate-900">Sign out</p>
                <p className="text-sm text-slate-500">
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
