import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Component/Home";
import Navbar from "./Nav/Navbar";
import Exercises from "./Component/Exercises";
import ExerciseDetails from "./Component/ExerciseDetails";
import Programs from "./Component/Programs";
import Equipment from "./pages/Equipment";
import BMI from "./pages/BMI";
import Login from "./pages/Login";
import RequireAdmin from "./components/RequireAdmin";
import AdminLayout from "./admin/AdminLayout";
import Overview from "./admin/Overview";
import ExercisesAdmin from "./admin/ExercisesAdmin";
import ProgramsAdmin from "./admin/ProgramsAdmin";
import EquipmentAdmin from "./admin/EquipmentAdmin";
import SettingsAdmin from "./admin/SettingsAdmin";
// Testing git change
function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 text-center text-fg">
      <p className="font-bold uppercase tracking-[0.3em] text-accent-text">404</p>
      <h1 className="mt-3 text-5xl font-black uppercase">Page not found</h1>
      <Link to="/" className="mt-8 rounded-full bg-accent px-7 py-3 font-bold text-accent-fg transition hover:bg-accent-hover">
        Back to home
      </Link>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Exercises" element={<Exercises />} />
        <Route path="/exercises/:id" element={<ExerciseDetails />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/equipment" element={<Equipment />} />
        <Route path="/bmi" element={<BMI />} />
        <Route path="/login" element={<Login />} />

        {/* Admin (admin account only) */}
        <Route
          path="/admin"
          element={
            <RequireAdmin>
              <AdminLayout />
            </RequireAdmin>
          }
        >
          <Route index element={<Overview />} />
          <Route path="exercises" element={<ExercisesAdmin />} />
          <Route path="programs" element={<ProgramsAdmin />} />
          <Route path="equipment" element={<EquipmentAdmin />} />
          <Route path="settings" element={<SettingsAdmin />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
