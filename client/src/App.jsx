import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Layout Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import { ProtectedRoute, AdminRoute } from './components/common/ProtectedRoute';

// Auth Pages
import Login from './components/auth/Login';
import Register from './components/auth/Register';

// Public Pages
import Home from './components/pages/Home';
import About from './components/pages/About';
import Team from './components/pages/Team';
import Events from './components/pages/Events';
import EventDetail from './components/pages/EventDetail';
import Projects from './components/pages/Projects';
import ProjectDetail from './components/pages/ProjectDetail';
import Contact from './components/pages/Contact';
import JoinUs from './components/pages/JoinUs';
import AIShowcase from './components/pages/AIShowcase';
import Profile from './components/pages/Profile';

// Admin Pages
import AdminDashboard from './components/admin/AdminDashboard';
import ManageUsers from './components/admin/ManageUsers';
import ManageTeam from './components/admin/ManageTeam';
import TeamForm from './components/admin/TeamForm';
import ManageEvents from './components/admin/ManageEvents';
import EventForm from './components/admin/EventForm';
import ManageProjects from './components/admin/ManageProjects';
import ProjectForm from './components/admin/ProjectForm';
import ManageContacts from './components/admin/ManageContacts';
import ManageJoinRequests from './components/admin/ManageJoinRequests';
import ManageContent from './components/admin/ManageContent';

// Layout wrapper for pages with Navbar and Footer
const MainLayout = ({ children }) => (
  <>
    <Navbar />
    <main className="min-h-screen">{children}</main>
    <Footer />
  </>
);

// Admin layout with just Navbar (no footer)
const AdminLayout = ({ children }) => (
  <>
    <Navbar />
    <main>{children}</main>
  </>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Auth Routes (no layout) */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Public Routes */}
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/about" element={<MainLayout><About /></MainLayout>} />
          <Route path="/team" element={<MainLayout><Team /></MainLayout>} />
          <Route path="/events" element={<MainLayout><Events /></MainLayout>} />
          <Route path="/events/:id" element={<MainLayout><EventDetail /></MainLayout>} />
          <Route path="/projects" element={<MainLayout><Projects /></MainLayout>} />
          <Route path="/projects/:id" element={<MainLayout><ProjectDetail /></MainLayout>} />
          <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
          <Route path="/join" element={<MainLayout><JoinUs /></MainLayout>} />
          <Route path="/ai-showcase" element={<MainLayout><AIShowcase /></MainLayout>} />

          {/* Protected Routes */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <MainLayout><Profile /></MainLayout>
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout><AdminDashboard /></AdminLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <AdminRoute>
                <AdminLayout><ManageUsers /></AdminLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/team"
            element={
              <AdminRoute>
                <AdminLayout><ManageTeam /></AdminLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/team/new"
            element={
              <AdminRoute>
                <AdminLayout><TeamForm /></AdminLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/team/:id"
            element={
              <AdminRoute>
                <AdminLayout><TeamForm /></AdminLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/events"
            element={
              <AdminRoute>
                <AdminLayout><ManageEvents /></AdminLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/events/new"
            element={
              <AdminRoute>
                <AdminLayout><EventForm /></AdminLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/events/:id"
            element={
              <AdminRoute>
                <AdminLayout><EventForm /></AdminLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/projects"
            element={
              <AdminRoute>
                <AdminLayout><ManageProjects /></AdminLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/projects/new"
            element={
              <AdminRoute>
                <AdminLayout><ProjectForm /></AdminLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/projects/:id"
            element={
              <AdminRoute>
                <AdminLayout><ProjectForm /></AdminLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/contacts"
            element={
              <AdminRoute>
                <AdminLayout><ManageContacts /></AdminLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/join-requests"
            element={
              <AdminRoute>
                <AdminLayout><ManageJoinRequests /></AdminLayout>
              </AdminRoute>
            }
          />
          <Route
            path="/admin/content"
            element={
              <AdminRoute>
                <AdminLayout><ManageContent /></AdminLayout>
              </AdminRoute>
            }
          />

          {/* 404 Not Found */}
          <Route
            path="*"
            element={
              <MainLayout>
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
                    <p className="text-xl text-gray-600 mb-8">Page not found</p>
                    <a href="/" className="btn-primary">Go Home</a>
                  </div>
                </div>
              </MainLayout>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
