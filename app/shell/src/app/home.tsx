import { Outlet, Navigate } from 'react-router-dom';

export default function Home({validUser}: {validUser: boolean}) {
    if (!validUser) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}