import React, { useState } from 'react';
import api from '../api';


function SearchByName() {
 const [searchName, setSearchName] = useState('');
  const [customer, setCustomer] = useState(null);
  const [message, setMessage] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setMessage('');
    setCustomer(null);

    // בדיקה בסיסית
    if (!searchName) {
      setMessage('נא להזין שם לחיפוש');
      return;
    }

    try {
      const res = await api.get(`/api/customers/search?name=${encodeURIComponent(searchName)}`);
      
      if (res.data && res.data.customer) {
        setCustomer(res.data.customer);
        setMessage('');
      }

    } catch (err) {
      if (err.response) {
        if (err.response.status === 404) {
          setMessage('לקוח לא נמצא');
        } else {
          setMessage(err.response.data.message || 'שגיאה בשרת');
        }
      } else {
        setMessage('שגיאת רשת');
      }
    }
  };

  return (
    <div style={{ marginBottom: '30px' }}>
      <h2>חיפוש לקוח</h2>

      <form onSubmit={handleSearch}>
        <div>
          <label>:שם</label><br />
          <input
            type="text"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />
        </div>

        <button type="submit" style={{ marginTop: '10px' }}>
          חפש
        </button>
      </form>

      {message && (
        <p style={{ color: 'blue', marginTop: '10px' }}>{message}</p>
      )}

      {customer && (
        <div style={{ 
          marginTop: '20px', 
          padding: '15px', 
          border: '2px solid #4CAF50',
          borderRadius: '5px',
          backgroundColor: '#f0f8f0'
        }}>
          <h3>פרטי לקוח:</h3>
          <p><strong>שם:</strong> {customer.name}</p>
          <p><strong>טלפון:</strong> {customer.phone}</p>
        </div>
      )}
    </div>
  );
}




/*
function SearchByName() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

   
    if (!name) {
      setMessage('נא למלא שם ומספר טלפון');
      return;
    }

    try {
      const res = await api.get('/api/Search', { name });
        setMessage(res);

    
      setName('');
      

    } catch (err) {
      if (err.response) {
        if (err.response.status === 409) {
          setMessage('מספר קיים');
        } else {
          setMessage(err.response.data.message || 'שגיאה בשרת');
        }
      } else {
        setMessage('שגיאת רשת');
      }
    }
  };

  return (
    <div style={{ marginBottom: '30px' }}>
      <h2>חיפוש לקוח</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>:שם</label><br />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>


        <button type="submit" style={{ marginTop: '10px' }}>
          שמור
        </button>
      </form>

      {message && (
        <p style={{ color: 'blue', marginTop: '10px' }}>{message}</p>
      )}
    </div>
  );
}

*/

export default SearchByName;
