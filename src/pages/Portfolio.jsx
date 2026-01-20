import { useEffect, useState } from "react";
import { readExcelFile } from "../utils/readExcel";
import { calculateDrawdown } from "../utils/calculateDrawdown";
import EquityCurveChart from "../components/EquityCurveChart";
import TrailingReturnsTable from "../components/TrailingReturnsTable";

export default function Portfolio() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("/React Assignment Historical NAV Report.xlsx")
            .then(res => {
                if (!res.ok) throw new Error("Failed to load Excel file");
                return res.blob();
            })
            .then(readExcelFile)
            .then(calculateDrawdown)
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p className="loading-text">Loading portfolio data...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="loading-container">
                <p className="loading-text" style={{ color: '#ef4444' }}>
                    Error: {error}
                </p>
            </div>
        );
    }

    return (
        <>
            <div className="page-header">
                <h1>Focused Portfolio</h1>
                <p>Track performance, returns, and drawdowns of your portfolio</p>
            </div>

            <TrailingReturnsTable data={data} />

            <EquityCurveChart data={data} />
        </>
    );
}
