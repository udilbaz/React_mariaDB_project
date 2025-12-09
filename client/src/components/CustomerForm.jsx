import React, { useState } from 'react';
import api from '../api';

function CustomerForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');



    if (!name || !phone) {
      setMessage('נא למלא שם ומספר טלפון');
      return;
    }

    try {
      const res = await api.post('/api/customers', { name, phone });
      setMessage(res.data.message || 'נשמר בהצלחה');

      setName('');
      setPhone('');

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
    <div style={{ marginBottom: '20px' }}>
      <h2>הוספת לקוח</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>:שם</label><br />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div style={{ marginTop: '10px' }}>
          <label>:טלפון</label><br />
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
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

export default CustomerForm;
