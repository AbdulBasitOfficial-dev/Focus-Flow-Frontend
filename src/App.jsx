import { AppRouter } from "./app/AppRouter";
import { ToastProvider } from "./components/ui";

function App() {
  console.log("App is rendering...");
  return (
    <ToastProvider>
      <AppRouter />
    </ToastProvider>
  );
}

export default App;
