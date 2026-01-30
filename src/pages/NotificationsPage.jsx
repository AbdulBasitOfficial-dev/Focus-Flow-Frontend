import { format } from "date-fns";
import {
  Bell,
  CheckCheck,
  Clock,
  AlertCircle,
  RefreshCw,
  Trash2,
} from "lucide-react";
import MainLayout from "../components/layout/MainLayout";
import {
  Card,
  CardBody,
  Badge,
  Button,
  SkeletonLoader,
} from "../components/ui";
import { useNotifications } from "../store/NotificationsContext";

export default function NotificationsPage() {
  const {
    notifications,
    unreadCount,
    isLoading,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
  } = useNotifications();

  const getNotificationIcon = (type) => {
    switch (type) {
      case "streak":
        return "🔥";
      case "milestone":
        return "🏆";
      case "title":
        return "👑";
      case "task":
        return "✅";
      default:
        return "📣";
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case "streak":
        return "bg-orange-100 text-orange-600";
      case "milestone":
        return "bg-amber-100 text-amber-600";
      case "title":
        return "bg-indigo-100 text-indigo-600";
      case "task":
        return "bg-emerald-100 text-emerald-600";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  if (isLoading && !notifications.length) {
    return (
      <MainLayout>
        <div className="space-y-8 animate-fade-in">
          <div className="flex justify-between items-center">
            <div className="space-y-2">
              <SkeletonLoader width="200px" height="32px" />
              <SkeletonLoader width="150px" height="20px" />
            </div>
          </div>
          <div className="space-y-4">
            <SkeletonLoader height="80px" borderRadius="12px" count={5} />
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-8 animate-fade-in pb-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Notifications
            </h1>
            <p className="text-slate-500 mt-1 font-medium">
              Stay updated on your progress and achievements.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                onClick={markAllAsRead}
                icon={<CheckCheck className="w-4 h-4" />}
                className="text-indigo-600"
              >
                Mark All Read
              </Button>
            )}
            <Button
              variant="ghost"
              onClick={fetchNotifications}
              icon={<RefreshCw className="w-4 h-4" />}
              className="text-slate-500"
            >
              Refresh
            </Button>
          </div>
        </div>

        {/* Unread Counter */}
        {unreadCount > 0 && (
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                <Bell className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="font-bold text-indigo-900">
                  You have {unreadCount} unread notification
                  {unreadCount > 1 ? "s" : ""}
                </p>
                <p className="text-sm text-indigo-600">
                  Tap on a notification to mark it as read
                </p>
              </div>
            </div>
            <Badge variant="primary" size="medium">
              {unreadCount} New
            </Badge>
          </div>
        )}

        {/* Notifications List */}
        {notifications.length > 0 ? (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <Card
                key={notification._id}
                className={`transition-all cursor-pointer ${
                  !notification.isRead
                    ? "border-indigo-200 bg-indigo-50/30"
                    : "hover:border-slate-200"
                }`}
                onClick={() =>
                  !notification.isRead && markAsRead(notification._id)
                }
              >
                <CardBody className="p-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${getNotificationColor(notification.type)}`}
                    >
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3
                            className={`font-semibold ${!notification.isRead ? "text-slate-900" : "text-slate-600"}`}
                          >
                            {notification.title}
                          </h3>
                          <p className="text-sm text-slate-500 mt-0.5 line-clamp-2">
                            {notification.message}
                          </p>
                        </div>
                        {!notification.isRead && (
                          <div className="w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0 mt-2"></div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                        <Clock className="w-3 h-3" />
                        <span>
                          {notification.createdAt
                            ? format(
                                new Date(notification.createdAt),
                                "MMM d, yyyy 'at' h:mm a",
                              )
                            : "Unknown date"}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-dashed">
            <CardBody className="p-16 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                <Bell className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                All caught up!
              </h3>
              <p className="text-slate-500 max-w-sm mx-auto">
                You don't have any notifications right now. Complete some tasks
                to start earning achievements!
              </p>
            </CardBody>
          </Card>
        )}
      </div>
    </MainLayout>
  );
}
