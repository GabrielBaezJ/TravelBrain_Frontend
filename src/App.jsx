import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import Trips from './pages/Trips/Trips';
import CreateTrip from './pages/Trips/CreateTrip';
import Destinations from './pages/Destinations/Destinations';
import Weather from './pages/Weather/Weather';
import Profile from './pages/Profile/Profile';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          
          {/* Protected routes */}
          <Route path="dashboard" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />
          <Route path="trips" element={
            <PrivateRoute>
              <Trips />
            </PrivateRoute>
          } />
          <Route path="trips/create" element={
            <PrivateRoute>
              <CreateTrip />
            </PrivateRoute>
          } />
          <Route path="destinations" element={
            <PrivateRoute>
              <Destinations />
            </PrivateRoute>
          } />
          <Route path="weather" element={
            <PrivateRoute>
              <Weather />
            </PrivateRoute>
          } />
          <Route path="profile" element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          } />
          
          {/* 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
