import { Link, useNavigate } from "react-router-dom";

export const RegisterRoute = () => {
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        const email = event.target.email.value;
        const password = event.target.password.value;
        const firstName = event.target.firstName.value;
        const lastName = event.target.lastName.value;
        
        fetch('http://localhost:3000/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password, firstName, lastName }),
        }).then(response => {
            if (response.status === 201) {
                navigate('/login');
            } else {
                alert('Registration failed. Please try again.');
            }
        }).catch(() => {
            alert('Registration failed. Please try again.');
        });
    }

    return (
        <div className="w-full h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded shadow-md w-96">
                <h1 className="w-full text-center text-xl font-bold">Register</h1>
                <form onSubmit={handleSubmit} className="flex flex-col mt-4 gap-4">
                    <div>
                        <label htmlFor="firstName">First Name</label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            className="w-full p-2 border border-gray-300 rounded mt-2"
                        />
                    </div>
                    <div>
                        <label htmlFor="lastName">Last Name</label>
                        <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            className="w-full p-2 border border-gray-300 rounded mt-2"
                        />
                    </div>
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
                        <span className="text-gray-600">Already have an account? </span>
                        <Link to="/login" className="text-blue-500 hover:underline">Login</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}