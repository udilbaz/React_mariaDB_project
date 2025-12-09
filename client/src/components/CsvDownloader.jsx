import React, { useState } from 'react';
import api from '../api';

function CsvDownloader() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [message, setMessage] = useState('');

  const downloadCsv = async () => {
    setMessage('');

    if (!startDate || !endDate) {
      setMessage('נא לבחור טווח תאריכים');
      return;
    }

    try {
      const response = await api.get('/api/customers/csv', {
        params: { startDate, endDate },
        responseType: 'blob', // חשוב כדי להוריד קובץ
      });

      // יצירת קובץ והורדה למחשב
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute(
        'download',
        `customers_${startDate}_to_${endDate}.csv`
      );
      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);

      setMessage('הקובץ הורד בהצלחה');

    } catch (err) {
      console.error(err);
      setMessage('שגיאת שרת');
    }
  };

  return (
    <div style={{ marginTop: '40px' }}>
      <h2>הורדת נתונים</h2>

      <div>
        <label>מתאריך:</label><br />
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>עד תאריך:</label><br />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      <button onClick={downloadCsv} style={{ marginTop: '15px' }}>
        הורד CSV
      </button>

      {message && (
        <p style={{ color: 'green', marginTop: '10px' }}>{message}</p>
      )}
    </div>
  );
}

export default CsvDownloader;
