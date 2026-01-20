import { Link } from "react-router-dom";

export default function Home() {
    const stats = [
        { label: "Total Return", value: "+22.5%", change: "+2.1% this month", positive: true },
        { label: "Current NAV", value: "₹287.45", change: "+0.8% today", positive: true },
        { label: "Max Drawdown", value: "-15.3%", change: "Last 1 year", positive: false },
        { label: "Sharpe Ratio", value: "1.42", change: "Risk adjusted", positive: true },
    ];

    return (
        <>
            <div className="home-hero">
                <h1>Welcome to Capitalmind Premium</h1>
                <p>
                    Track your portfolio performance, analyze returns, and make informed investment decisions
                    with our comprehensive analytics dashboard.
                </p>
            </div>

            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card">
                        <div className="stat-label">{stat.label}</div>
                        <div className="stat-value">{stat.value}</div>
                        <div className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
                            {stat.change}
                        </div>
                    </div>
                ))}
            </div>

            <div className="card">
                <div className="card-header">
                    <h3 className="card-title">🚀 Quick Actions</h3>
                </div>
                <div className="card-body">
                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                        <Link
                            to="/portfolio"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '14px 24px',
                                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                color: 'white',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                fontWeight: '600',
                                fontSize: '14px',
                                transition: 'all 0.2s ease',
                                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
                            }}
                        >
                            📊 View Portfolio Dashboard
                        </Link>
                        <button
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '14px 24px',
                                background: 'white',
                                color: '#1f2937',
                                border: '1px solid #e5e7eb',
                                borderRadius: '8px',
                                fontWeight: '600',
                                fontSize: '14px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            📥 Download Report
                        </button>
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="card-header">
                    <h3 className="card-title">📰 Latest Updates</h3>
                </div>
                <div className="card-body">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {[
                            { title: "Market Analysis: Q4 2024 Review", date: "Jan 15, 2025", tag: "Analysis" },
                            { title: "Portfolio rebalancing completed", date: "Jan 10, 2025", tag: "Update" },
                            { title: "New stock added: HDFC Bank", date: "Jan 5, 2025", tag: "Trade" },
                        ].map((item, i) => (
                            <div
                                key={i}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '16px',
                                    background: '#f8f9fc',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                <div>
                                    <div style={{ fontWeight: 600, color: '#1f2937', marginBottom: '4px' }}>
                                        {item.title}
                                    </div>
                                    <div style={{ fontSize: '13px', color: '#6b7280' }}>
                                        {item.date}
                                    </div>
                                </div>
                                <span style={{
                                    padding: '4px 12px',
                                    background: '#6366f1',
                                    color: 'white',
                                    borderRadius: '20px',
                                    fontSize: '11px',
                                    fontWeight: 600
                                }}>
                                    {item.tag}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
