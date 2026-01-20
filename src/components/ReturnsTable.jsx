export default function ReturnsTable({ data }) {
    return (
        <table>
            <thead>
                <tr>
                    <th>Month</th>
                    <th>Return (%)</th>
                </tr>
            </thead>
            <tbody>
                {data.map((r, i) => (
                    <tr key={i}>
                        <td>{r.month}</td>
                        <td style={{ color: r.return >= 0 ? "green" : "red" }}>
                            {r.return}%
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
