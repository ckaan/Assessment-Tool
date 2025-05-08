// src/ui/dashboard/CategoryChart.jsx
import React from 'react';
import { Bar } from 'react-chartjs-2';

export default function CategoryChart({ title, questions }) {
  const labels = questions.map(q => q.question_id);
  const dataValues = questions.map(q => q.response_value);
  const data = {
    labels,
    datasets: [{
      label: title,
      data: dataValues,
      backgroundColor: 'rgba(75,192,192,0.6)',
    }]
  };
  const options = {
    responsive: true,
    plugins: { title: { display: true, text: title } },
    scales: {
      y: { min: 1, max: 5, title: { display: true, text: 'Score' } },
      x: { title: { display: true, text: 'Question ID' } }
    }
  };
  return <Bar data={data} options={options} />;
}

