import { useState, useEffect } from "react";
import {
  Bell,
  Moon,
  Sun,
  HelpCircle,
  ExternalLink,
  CheckCircle2,
  Monitor,
} from "lucide-react";
import MainLayout from "../components/layout/MainLayout";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Toggle,
} from "../components/ui";
import config from "../config";
import { useTheme } from "../context/ThemeContext";

export default function SettingsPage() {
  const { theme, setTheme, isDark } = useTheme();

  const [notifications, setNotifications] = useState(() => {
    try {
      const stored = localStorage.getItem("focusflow-notifications");
      return stored
        ? JSON.parse(stored)
        : {
            streakReminders: true,
            milestoneAlerts: true,
            weeklyReport: false,
          };
    } catch {
      return {
        streakReminders: true,
        milestoneAlerts: true,
        weeklyReport: false,
      };
    }
  });

  // Persist notification preferences
  useEffect(() => {
    try {
      localStorage.setItem(
        "focusflow-notifications",
        JSON.stringify(notifications),
      );
    } catch (error) {
      console.error("Error saving notification preferences:", error);
    }
  }, [notifications]);

  const handleNotificationToggle = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const themeOptions = [
    {
      value: "light",
      label: "Light",
      description: "Bright and clean",
      icon: Sun,
      iconColor: "text-amber-500",
    },
    {
      value: "dark",
      label: "Dark",
      description: "Easy on the eyes",
      icon: Moon,
      iconColor: "text-indigo-500",
    },
  ];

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
            {/* Streak Reminders */}
            <div className="flex items-center justify-between py-4">
              <div className="flex-1 pr-4">
                <p className="font-semibold text-slate-900">Streak Reminders</p>
                <p className="text-sm text-slate-500">
                  Get reminded to maintain your streaks
                </p>
              </div>
              <Toggle
                id="streak-reminders"
                checked={notifications.streakReminders}
                onChange={() => handleNotificationToggle("streakReminders")}
                size="medium"
              />
            </div>

            {/* Milestone Alerts */}
            <div className="flex items-center justify-between py-4">
              <div className="flex-1 pr-4">
                <p className="font-semibold text-slate-900">Milestone Alerts</p>
                <p className="text-sm text-slate-500">
                  Celebrate when you hit milestones
                </p>
              </div>
              <Toggle
                id="milestone-alerts"
                checked={notifications.milestoneAlerts}
                onChange={() => handleNotificationToggle("milestoneAlerts")}
                size="medium"
              />
            </div>

            {/* Weekly Report */}
            <div className="flex items-center justify-between py-4">
              <div className="flex-1 pr-4">
                <p className="font-semibold text-slate-900">Weekly Report</p>
                <p className="text-sm text-slate-500">
                  Receive a weekly summary of your progress
                </p>
              </div>
              <Toggle
                id="weekly-report"
                checked={notifications.weeklyReport}
                onChange={() => handleNotificationToggle("weeklyReport")}
                size="medium"
              />
            </div>
          </CardBody>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {isDark ? (
                <Moon className="w-5 h-5 text-indigo-500" />
              ) : (
                <Sun className="w-5 h-5 text-amber-500" />
              )}
              Appearance
            </CardTitle>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-2 gap-4">
              {themeOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = theme === option.value;

                return (
                  <button
                    key={option.value}
                    onClick={() => setTheme(option.value)}
                    className={`
                      relative p-4 rounded-xl border-2 transition-all duration-200
                      ${
                        isSelected
                          ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20"
                          : "border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600"
                      }
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2
                      hover:shadow-md active:scale-[0.98]
                    `}
                    aria-pressed={isSelected}
                    type="button"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Icon className={`w-5 h-5 ${option.iconColor}`} />
                      {isSelected && (
                        <CheckCircle2 className="w-5 h-5 text-indigo-500" />
                      )}
                    </div>
                    <p className="font-semibold text-slate-900 text-left">
                      {option.label}
                    </p>
                    <p className="text-xs text-slate-500 text-left mt-0.5">
                      {option.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Current Theme Status */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Monitor className="w-4 h-4" />
                <span>
                  Current theme:{" "}
                  <span className="font-medium text-slate-700 capitalize">
                    {theme}
                  </span>
                </span>
              </div>
              <div
                className={`
                w-3 h-3 rounded-full 
                ${isDark ? "bg-indigo-500" : "bg-amber-500"}
                animate-pulse
              `}
              />
            </div>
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
            <div className="border-t border-slate-100 pt-4 space-y-1">
              <a
                href="#"
                className="flex items-center justify-between py-2.5 px-3 -mx-3 text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all"
              >
                <span className="font-medium">Privacy Policy</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="flex items-center justify-between py-2.5 px-3 -mx-3 text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all"
              >
                <span className="font-medium">Terms of Service</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="flex items-center justify-between py-2.5 px-3 -mx-3 text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all"
              >
                <span className="font-medium">Help & Support</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </CardBody>
        </Card>

        {/* Footer */}
        <p className="text-center text-sm text-slate-400">
          Made with ❤️ for productivity enthusiasts
        </p>
      </div>
    </MainLayout>
  );
}
