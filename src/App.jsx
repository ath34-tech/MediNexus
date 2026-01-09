import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import PatientList from "./pages/doctor/PatientList";
import CaseDetail from "./pages/doctor/CaseDetail";
import PatientDetail from "./pages/doctor/PatientDetail";
import AddPatient from "./pages/doctor/AddPatient";
import AddCase from "./pages/doctor/AddCase";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import "./styles/global.css";
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* FULL-WIDTH APP SHELL */}
        <div className="app-shell">
          <Navbar />

          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
  path="/doctor/patients"
  element={
    <ProtectedRoute>
      <PatientList />
    </ProtectedRoute>
  }
/>
<Route
  path="/doctor/case/:caseId"
  element={
    <ProtectedRoute>
      <CaseDetail />
    </ProtectedRoute>
  }
/>
<Route
  path="/doctor/patient/:patientId"
  element={
    <ProtectedRoute>
      <PatientDetail />
    </ProtectedRoute>
  }
/>
<Route
  path="/doctor/add-patient"
  element={
    <ProtectedRoute>
      <AddPatient />
    </ProtectedRoute>
  }
/>

<Route
  path="/doctor/add-case"
  element={
    <ProtectedRoute>
      <AddCase />
    </ProtectedRoute>
  }
/>

          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
