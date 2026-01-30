import { AuthProvider, NotificationsProvider } from "../store";

/**
 * App Providers - wraps the app with all required context providers
 */
export function AppProviders({ children }) {
  return (
    <AuthProvider>
      <NotificationsProvider>{children}</NotificationsProvider>
    </AuthProvider>
  );
}

export default AppProviders;
