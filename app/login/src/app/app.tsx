import { Routes, Route } from 'react-router-dom';
import Signin from './Components/signin';
import Login from './Components/login';

export function App({setValidUser}: {setValidUser?: (validUser: boolean) => void}) {
  return (
    <Routes>
      <Route path="signin" element={<Signin />} />
      <Route path="/" element={<Login setValidUser={setValidUser} />} />
    </Routes>
  );
}

export default App;


