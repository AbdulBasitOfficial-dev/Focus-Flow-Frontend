import { useState } from "react";
import {
  Settings,
  Bell,
  Moon,
  Sun,
  Globe,
  Shield,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import MainLayout from "../components/layout/MainLayout";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Button,
} from "../components/ui";
import config from "../config";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    streakReminders: true,
    milestoneAlerts: true,
    weeklyReport: false,
  });

  const [appearance, setAppearance] = useState("light");

  const handleNotificationToggle = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <MainLayout>
      <div className="space-y-8 animate-fade-in pb-12 max-w-3xl mx-auto">
        {/* Header Section */}
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Settings
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            Customize your FocusFlow experience.
          </p>
        </div>

        {/* Notifications Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-indigo-500" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardBody className="divide-y divide-slate-100">
            <div className="flex items-center justify-between py-4">
              <div>
                <p className="font-semibold text-slate-900">Streak Reminders</p>
                <p className="text-sm text-slate-500">
                  Get reminded to maintain your streaks
                </p>
              </div>
              <button
                onClick={() => handleNotificationToggle("streakReminders")}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  notifications.streakReminders
                    ? "bg-indigo-600"
                    : "bg-slate-200"
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                    notifications.streakReminders
                      ? "translate-x-7"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between py-4">
              <div>
                <p className="font-semibold text-slate-900">Milestone Alerts</p>
                <p className="text-sm text-slate-500">
                  Celebrate when you hit milestones
                </p>
              </div>
              <button
                onClick={() => handleNotificationToggle("milestoneAlerts")}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  notifications.milestoneAlerts
                    ? "bg-indigo-600"
                    : "bg-slate-200"
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                    notifications.milestoneAlerts
                      ? "translate-x-7"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between py-4">
              <div>
                <p className="font-semibold text-slate-900">Weekly Report</p>
                <p className="text-sm text-slate-500">
                  Receive a weekly summary of your progress
                </p>
              </div>
              <button
                onClick={() => handleNotificationToggle("weeklyReport")}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  notifications.weeklyReport ? "bg-indigo-600" : "bg-slate-200"
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                    notifications.weeklyReport
                      ? "translate-x-7"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </CardBody>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {appearance === "dark" ? (
                <Moon className="w-5 h-5 text-indigo-500" />
              ) : (
                <Sun className="w-5 h-5 text-amber-500" />
              )}
              Appearance
            </CardTitle>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setAppearance("light")}
                className={`p-4 rounded-xl border-2 transition-all ${
                  appearance === "light"
                    ? "border-indigo-500 bg-indigo-50"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <Sun className="w-5 h-5 text-amber-500" />
                  {appearance === "light" && (
                    <CheckCircle2 className="w-5 h-5 text-indigo-500" />
                  )}
                </div>
                <p className="font-semibold text-slate-900 text-left">Light</p>
                <p className="text-xs text-slate-500 text-left">
                  Bright and clean
                </p>
              </button>

              <button
                onClick={() => setAppearance("dark")}
                className={`p-4 rounded-xl border-2 transition-all ${
                  appearance === "dark"
                    ? "border-indigo-500 bg-indigo-50"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <Moon className="w-5 h-5 text-indigo-500" />
                  {appearance === "dark" && (
                    <CheckCircle2 className="w-5 h-5 text-indigo-500" />
                  )}
                </div>
                <p className="font-semibold text-slate-900 text-left">Dark</p>
                <p className="text-xs text-slate-500 text-left">
                  Easy on the eyes
                </p>
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-4 text-center">
              Dark mode is coming soon!
            </p>
          </CardBody>
        </Card>

        {/* About */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-indigo-500" />
              About
            </CardTitle>
          </CardHeader>
          <CardBody className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <span className="text-slate-600">App Version</span>
              <span className="font-bold text-slate-900">
                {config.appVersion}
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-slate-600">App Name</span>
              <span className="font-bold text-slate-900">{config.appName}</span>
            </div>
            <div className="border-t border-slate-100 pt-4 space-y-2">
              <a
                href="#"
                className="flex items-center justify-between py-2 text-slate-600 hover:text-indigo-600 transition-colors"
              >
                <span>Privacy Policy</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="flex items-center justify-between py-2 text-slate-600 hover:text-indigo-600 transition-colors"
              >
                <span>Terms of Service</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="flex items-center justify-between py-2 text-slate-600 hover:text-indigo-600 transition-colors"
              >
                <span>Help & Support</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </CardBody>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400">
          Made with ❤️ for productivity enthusiasts
        </p>
      </div>
    </MainLayout>
  );
}
