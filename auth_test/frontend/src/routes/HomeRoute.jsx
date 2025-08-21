import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';

export const HomeRoute = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState();

    const logout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    }

    useEffect(() => {
        fetch('http://localhost:3000/api/logged-in-user', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
            }
        }).then(async response => {
            if(response.status === 200) {
                const data = await response.json();
                setUser(data.user);
            } else {
                navigate('/login');
            }
        }).catch(() => {
            navigate('/login');
        });
    }, [navigate]);

    return (
        <div className="w-full h-screen flex items-center justify-center bg-gray-100">
            {user ? (
                <div className="flex flex-col justify-center items-center gap-4 bg-white p-8 rounded shadow-md w-96">
                    <h1 className="w-full text-center text-xl font-bold">Hi, {user.firstName} {user.lastName}.</h1>
                    <p className="text-center mt-4">Welcome to the Home Page!</p>
                    <div>Email: {user.email}</div>
                    <button onClick={logout} type="button" className="w-full bg-red-500 text-white p-2 rounded mt-4 hover:bg-red-600">
                        Logout
                    </button>
                </div>
            ) : (
                <p className="text-black">Loading...</p>
            )}
        </div>
    );
}