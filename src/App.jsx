import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Projects from "./pages/Projects";
import NotFound from "./pages/NotFound";
function App(){
  return(
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<AppLayout title="Dashboard"><Dashboard /></AppLayout>} />
      <Route path="/tasks" element={<AppLayout title="Tasks"><Tasks /></AppLayout>} />
      <Route path="/projects" element={<AppLayout title="Projects"><Projects /></AppLayout>} />
      <Route path="*" element={<AppLayout title="Not Found"><NotFound /></AppLayout>} />
    </Routes>
  )
}
export default App;