import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
    const location = useLocation();

    const navItems = [
        { path: "/", label: "Home", icon: "🏠" },
        { path: "/portfolio", label: "Portfolios", icon: "📊" },
        { path: "#", label: "Experimentals", icon: "🧪" },
        { path: "#", label: "Slack Archives", icon: "💬" },
        { path: "#", label: "Refer a friend", icon: "🎁" },
        { path: "#", label: "Gift a subscription", icon: "🎫" },
        { path: "#", label: "Account", icon: "👤" },
    ];

    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <h3>
                    <span className="logo-icon">C</span>
                    capitalmind
                    <span className="premium-badge">premium</span>
                </h3>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item, index) => (
                    <Link
                        key={index}
                        to={item.path}
                        className={location.pathname === item.path ? "active" : ""}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        {item.label}
                    </Link>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="sidebar-user">
                    <div className="sidebar-user-avatar">CM</div>
                    <div className="sidebar-user-info">
                        <div className="sidebar-user-name">CMPSV</div>
                        <div className="sidebar-user-plan">Valid till Apr 15, 2025</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
