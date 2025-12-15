import { useNavigate } from 'react-router-dom';

export default function Welcome() {
    const navigate = useNavigate();

    function handleLogin() {
        navigate('/login');
    }

    function handleSignUp() {
        navigate('/login/signin');
    }

    return (
        <div>
            <p> This is the application written using nx, microfrontends, routing, mudule federation </p>
            <button onClick={handleLogin}> Login </button>
            <button onClick={handleSignUp}> SignUp </button>
        </div>
    );
}