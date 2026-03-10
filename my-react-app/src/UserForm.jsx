import { useState } from 'react';

export default function UserForm() {
  // Ініціалізація стану одним об'єктом formData
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    groupCode: '',
    email: ''
  });

  // Універсальний обробник змін для всіх полів
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value // Оновлюємо лише те поле, яке змінилося
    }));
  };

  return (
    <div style={{ maxWidth: '400px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      <h2>Реєстрація студента</h2>
      
      {/* Форма для вводу даних */}
      <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <label style={{ display: 'flex', flexDirection: 'column' }}>
          Ім'я:
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
          />
        </label>
        
        <label style={{ display: 'flex', flexDirection: 'column' }}>
          Прізвище:
          <input 
            type="text" 
            name="surname" 
            value={formData.surname} 
            onChange={handleChange} 
          />
        </label>
        
        <label style={{ display: 'flex', flexDirection: 'column' }}>
          Код групи:
          <input 
            type="text" 
            name="groupCode" 
            value={formData.groupCode} 
            onChange={handleChange} 
          />
        </label>
        
        <label style={{ display: 'flex', flexDirection: 'column' }}>
          Електронна пошта:
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
          />
        </label>
      </form>

      <hr style={{ margin: '30px 0' }} />

      {/* Блок відображення введених даних */}
      <div>
        <h3>Введені дані:</h3>
        <ul style={{ lineHeight: '1.6' }}>
          <li><strong>Ім'я:</strong> {formData.name}</li>
          <li><strong>Прізвище:</strong> {formData.surname}</li>
          <li><strong>Код групи:</strong> {formData.groupCode}</li>
          <li><strong>Електронна пошта:</strong> {formData.email}</li>
        </ul>
      </div>
    </div>
  );
}