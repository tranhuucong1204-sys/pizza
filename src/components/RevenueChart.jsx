"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Đăng ký các thành phần của Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function RevenueChart({ labels = [], dataValues = [] }) {
  const data = {
    labels: labels.length > 0 ? labels : ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ nhật"],
    datasets: [
      {
        label: "Doanh thu (VNĐ)",
        data: dataValues.length > 0 ? dataValues : [0, 0, 0, 0, 0, 0, 0],
        backgroundColor: "#8b0000",
        borderColor: "#5a0000",
        borderWidth: 1,
        borderRadius: 4, 
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // Để biểu đồ fill vừa div cha
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: false,
        text: "Biểu đồ doanh thu tuần này",
      },
      tooltip: {
        callbacks: {
          label: function(context) {
             let label = context.dataset.label || '';
             if (label) {
                 label += ': ';
             }
             if (context.parsed.y !== null) {
                 label += new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(context.parsed.y);
             }
             return label;
          }
        }
      }
    },
    scales: {
        y: {
            beginAtZero: true,
            ticks: {
                callback: function(value) {
                    if (value >= 1000000) {
                        return (value / 1000000) + "M";
                    }
                    if (value >= 1000) {
                        return (value / 1000) + "k";
                    }
                    return value;
                }
            }
        }
    }
  };

  return <Bar data={data} options={options} />;
}
