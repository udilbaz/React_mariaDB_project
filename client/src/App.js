import React from 'react';
import CustomerForm from './components/CustomerForm';
import CsvDownloader from './components/CsvDownloader';
import SearchByName from './components/SearchByName';


function App() {
  return (
    <div style={{ padding: '100px', textAlign: 'center' }}>
      <h1>מערכת ניהול לקוחות</h1>
      <CustomerForm />
      <CsvDownloader />
      <SearchByName />
    </div>
  );
}

export default App;
