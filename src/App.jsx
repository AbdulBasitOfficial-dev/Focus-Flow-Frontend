import { AppRouter } from "./app/AppRouter";
import { ToastProvider } from "./components/ui";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  console.log("App is rendering...");
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppRouter />
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
