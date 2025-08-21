import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LoginRoute } from './routes/LoginRoute'
import { RegisterRoute } from './routes/RegisterRoute'
import { HomeRoute } from './routes/HomeRoute'
import UsersPage from './routes/users'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" index element={<HomeRoute />} />
        <Route path="/login" element={<LoginRoute />} />
        <Route path="/register" element={<RegisterRoute />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="*" element={<h1 className="text-center text-red-500 mt-6">404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
