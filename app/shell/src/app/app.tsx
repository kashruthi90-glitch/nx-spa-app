import React from 'react';
import Welcome from './welcome';
import { Route, Routes, useNavigate } from 'react-router-dom';
import Home from './home';

const Products = React.lazy(() => import('products/Module'));

const Dashboard = React.lazy(() => import('dashboard/Module'));

const Login = React.lazy(() => import('login/Module'));

export function App() {
  const navigate = useNavigate();
  const [isValidUser, setIsValidUser] = React.useState(false);

  function setValidUser(validUser: boolean) {
    console.log('setting user valid');
    setIsValidUser(validUser);
    navigate("/products", {replace: true});
  }

  return (
    <React.Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route element={<Home validUser={isValidUser} /> }>
          <Route path="/products" element={<Products />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
        <Route path="/login/*" element={<Login setValidUser={setValidUser} />} />
      </Routes>
    </React.Suspense>
  );
}

export default App;
