import * as XLSX from "xlsx";

// Excel stores dates as serial numbers (days since 1900-01-01)
// This function converts them to JS Dates
const excelDateToJSDate = (excelDate) => {
    // If it's already a valid date string, parse it
    if (typeof excelDate === 'string') {
        const parsed = new Date(excelDate);
        if (!isNaN(parsed.getTime())) {
            return parsed;
        }
    }

    // If it's a number (Excel serial date)
    if (typeof excelDate === 'number') {
        // Excel's epoch is January 1, 1900
        // But Excel incorrectly treats 1900 as a leap year, so we adjust
        const msPerDay = 24 * 60 * 60 * 1000;
        const excelEpoch = new Date(1899, 11, 30); // Dec 30, 1899
        return new Date(excelEpoch.getTime() + excelDate * msPerDay);
    }

    // Fallback
    return new Date(excelDate);
};

export const readExcelFile = async (blob) => {
    const buffer = await blob.arrayBuffer();
    const workbook = XLSX.read(buffer, { cellDates: true });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    const rows = XLSX.utils.sheet_to_json(sheet, { range: 5, raw: false });

    return rows.map(row => {
        const dateValue = row["NAV Date"];
        let parsedDate;

        // Try parsing the date
        if (dateValue instanceof Date) {
            parsedDate = dateValue;
        } else if (typeof dateValue === 'number') {
            parsedDate = excelDateToJSDate(dateValue);
        } else if (typeof dateValue === 'string') {
            // Try different date formats
            parsedDate = new Date(dateValue);
            if (isNaN(parsedDate.getTime())) {
                // Try DD-MM-YYYY or DD/MM/YYYY format
                const parts = dateValue.split(/[-\/]/);
                if (parts.length === 3) {
                    parsedDate = new Date(parts[2], parts[1] - 1, parts[0]);
                }
            }
        } else {
            parsedDate = new Date();
        }

        return {
            date: parsedDate,
            nav: Number(row["NAV (Rs)"] || row["NAV"] || 0)
        };
    }).filter(item => !isNaN(item.date.getTime()) && !isNaN(item.nav))
        .reverse();
};
