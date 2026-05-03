import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/public/Home';
import Login from './pages/public/Login';
import Signup from './pages/public/Signup';
import Dashboard from './pages/app/Dashboard';
import AppLayout from './components/layout/AppLayout';
import APIs from './pages/app/APIs';
import Billing from './pages/app/Billing';
import ProtectedRoutes from './routes/ProtectedRoutes';

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/login" element={<Login />} />

                <Route path="/dashboard" element={
                    <ProtectedRoutes>
                        <AppLayout>
                            <Dashboard />
                        </AppLayout>
                    </ProtectedRoutes>
                } />

                <Route path="/apis" element={
                    <ProtectedRoutes>
                        <AppLayout>
                            <APIs />
                        </AppLayout>
                    </ProtectedRoutes>
                } />

                <Route path="/billing" element={
                    <ProtectedRoutes>
                        <AppLayout>
                            <Billing />
                        </AppLayout>
                    </ProtectedRoutes>
                } />
            </Routes>
        </BrowserRouter>
    );
}

export default App;