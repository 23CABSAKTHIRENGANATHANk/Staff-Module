import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';

export const exportToExcel = (data, filename) => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
  const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const dataBlob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  saveAs(dataBlob, `${filename}.xlsx`);
};

export const generateReport = (bookings, fleet) => {
  const report = {
    bookings: bookings.map(b => ({
      ...b,
      timestamp: new Date().toISOString()
    })),
    fleet: fleet.map(f => ({
      ...f,
      lastUpdated: new Date().toISOString()
    }))
  };

  const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `airswift-report-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// Create a multi-sheet Excel workbook containing Bookings and Fleet sheets
export const generateReportExcel = (bookings = [], fleet = [], filename = `airswift-report-${new Date().toISOString().split('T')[0]}`) => {
  // Normalize booking rows (convert nested or date objects to strings)
  const bookingsSheetData = bookings.map(b => ({
    id: b.id,
    patientName: b.patientName,
    type: b.type,
    status: b.status,
    from: b.from,
    to: b.to,
    condition: b.condition,
    price: typeof b.price === 'number' ? b.price : Number(b.price) || b.price,
    ...(b.timestamp ? { timestamp: b.timestamp } : {})
  }));

  const fleetSheetData = fleet.map(f => ({
    id: f.id,
    model: f.model,
    status: f.status,
    flightHours: f.flightHours || 0,
    lastMaintenance: f.lastMaintenance || ''
  }));

  const wb = XLSX.utils.book_new();
  const wsBookings = XLSX.utils.json_to_sheet(bookingsSheetData);
  const wsFleet = XLSX.utils.json_to_sheet(fleetSheetData);

  XLSX.utils.book_append_sheet(wb, wsBookings, 'Bookings');
  XLSX.utils.book_append_sheet(wb, wsFleet, 'Fleet');

  // Optionally add a simple summary sheet
  const summary = [
    { Metric: 'Total Bookings', Value: bookings.length },
    { Metric: 'Total Aircraft', Value: fleet.length }
  ];
  const wsSummary = XLSX.utils.json_to_sheet(summary);
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

  const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const dataBlob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  saveAs(dataBlob, `${filename}.xlsx`);
};