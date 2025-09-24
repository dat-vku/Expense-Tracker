import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
// Đăng ký các thành phần cho Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ExpenseChart = ({ expenses }) => {
  // Lấy danh sách tên khoản chi làm nhãn
  const labels = expenses.map((e) => e.title);
  // Lấy danh sách số tiền chi tiêu
  const amounts = expenses.map((e) => e.amount);

  const data = {
    labels,
    datasets: [
      {
        label: "Chi tiêu (VND)",
        data: amounts,
        backgroundColor: "rgba(75, 192, 192, 0.5)",
      },
    ],
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto" }}>
      <h2>Biểu đồ chi tiêu</h2>
      <Bar data={data} />
    </div>
  );
};

export default ExpenseChart;
