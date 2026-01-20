export const calculateDrawdown = (data) => {
    let peak = data[0].nav;

    return data.map(d => {
        peak = Math.max(peak, d.nav);
        return {
            ...d,
            drawdown: (((d.nav - peak) / peak) * 100).toFixed(2)
        };
    });
};
