import { Link, useNavigate } from "react-router-dom";

export const LoginRoute = () => {
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        const email = event.target.email.value;
        const password = event.target.password.value;

        fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        }).then(async response => {
            if (response.status === 200) {
                const data = await response.json();
                localStorage.setItem('token', data.token);
                navigate('/');
            } else {
                alert('Invalid email or password. Please try again.');
            }
        }).catch(() => {
            alert('Invalid email or password. Please try again.');
        });
    }

    return (
        <div className="w-full h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded shadow-md w-96">
                <h1 className="w-full text-center text-xl font-bold">Login</h1>
                <form onSubmit={handleSubmit} className="flex flex-col mt-4 gap-4">
                    <div>
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="w-full p-2 border border-gray-300 rounded mt-2"
                        />
                    </div>
                    <div>
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className="w-full p-2 border border-gray-300 rounded mt-2"
                        />
                    </div>
                    <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded mt-4 hover:bg-blue-600">
                        Login
                    </button>
                    <div className="mt-4 text-center">
                        <span className="text-gray-600">Don't have an account? </span>
                        <Link to="/register" className="text-blue-500 hover:underline">Register</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}