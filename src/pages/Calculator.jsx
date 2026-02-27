import React, { useState, useEffect } from 'react';

export default function Mood() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.body.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const isDark = theme === 'dark';

  return (
    <div className="min-vh-100">
      <div className="container py-5">
        <button className="btn btn-primary mb-4" onClick={toggleTheme}>
          {isDark ? "Светлая тема 🌞" : "Тёмная тема 🌙"}
        </button>

        <div className="card p-4">
          <h3>Текущая тема: {theme}</h3>
        </div>
      </div>
    </div>
  );
}