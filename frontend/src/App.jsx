
import React from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

// Authentication
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Dashboards
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";

function App() {

    return (
        <AuthProvider>

            <BrowserRouter>
                <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
                    <Navbar />
                    <main className="flex-1">
                        <Routes>

                    {/* Public Pages */}

                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/courses"
                        element={<Courses />}
                    />

                    {/* Authentication Pages */}

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    {/* Student Dashboard */}

                    <Route
                        path="/student-dashboard"
                        element={
                            <ProtectedRoute
                                allowedRoles={["student"]}
                            >
                                <StudentDashboard />
                            </ProtectedRoute>
                        }
                    />

                    {/* Teacher Dashboard */}

                    <Route
                        path="/teacher-dashboard"
                        element={
                            <ProtectedRoute
                                allowedRoles={["teacher"]}
                            >
                                <TeacherDashboard />
                            </ProtectedRoute>
                        }
                    />

                    {/* Unknown URLs */}

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />

                </Routes>
                    </main>
                </div>

            </BrowserRouter>

        </AuthProvider>
    );
}

export default App;
