import { Link, Outlet } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
    return (
        <div className="app-wrapper">
            <nav className="navbar">
                <div className="nav-brand">
                    <span className="nav-logo">⚡</span>
                    <span className="nav-title">Activity 4</span>
                </div>
                <ul className="nav-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/price-checker">Price Checker</Link></li>
                    <li><Link to="/api-practice">API Practice</Link></li>
                </ul>
            </nav>
            <main className="main-content">
                <Outlet />
            </main>
        </div>
    )
}

export default Navigation
