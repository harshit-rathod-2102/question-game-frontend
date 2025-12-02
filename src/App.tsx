import { BrowserRouter } from "react-router-dom";

import "@/App.css";
import RouteDefinitions from "./routes/RouteDefinitions";
import AppQueryClientProvider from "./app/provider";
import Toaster from "./components/toast/Toaster";

function App() {
  return (
    <BrowserRouter>
      <AppQueryClientProvider>
        <RouteDefinitions />
      </AppQueryClientProvider>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
