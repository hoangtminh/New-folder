// app/study/page.jsx
"use client";

import React, { useState, useEffect } from "react";
import {
  Menu,
  Settings,
  Image,
  Camera,
  User,
  Volume2,
} from "lucide-react";

// Import cho biểu đồ
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler, // Thêm Filler để tô màu bên dưới line
} from "chart.js";
import { Line } from "react-chartjs-2";

// Đăng ký các thành phần của Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler // Đăng ký Filler
);

export default function StudyPage() {
  // --- State ---
  const initialTime = 25 * 60; // 25 phút
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isActive, setIsActive] = useState(false);
  const [backgroundUrl, setBackgroundUrl] = useState(
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2070" // Ảnh nền mặc định
  );
  const [tempUrl, setTempUrl] = useState(backgroundUrl);

  // --- Logic đếm ngược ---
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  // --- Hàm xử lý ---
  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(initialTime);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  };

  const handleBackgroundChange = (e) => {
    e.preventDefault();
    if (tempUrl) {
      setBackgroundUrl(tempUrl);
    }
  };

  // --- Dữ liệu cho biểu đồ ---
  const chartData = {
    labels: ["0:00", "5:00", "10:00", "15:00", "20:00", "25:00"],
    datasets: [
      {
        label: "Độ tập trung",
        data: [65, 59, 80, 81, 75, 90], // Dữ liệu giả
        fill: true,
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        borderColor: "rgba(255, 255, 255, 0.8)",
        tension: 0.4,
        pointBackgroundColor: "#fff",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: { color: "#fff" },
        grid: { color: "rgba(255, 255, 255, 0.2)" },
      },
      x: {
        ticks: { color: "#fff" },
        grid: { color: "rgba(255, 255, 255, 0.2)" },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    // Chúng ta dùng style object cho background
    <div
      className="study-container"
      style={{ backgroundImage: `url(${backgroundUrl})` }}
    >
      {/* ===== Sidebar Trái (Tự động ẩn) ===== */}
      <aside className="sidebar-left">
        <div className="sidebar-icon">
          <Menu />
        </div>
        <div className="sidebar-icon">
          <Settings />
        </div>
      </aside>

      {/* ===== Nội dung chính (Giữa) ===== */}
      <main className="main-content">
        <div className="timer-container glassmorphism">
          <div className="timer-display">{formatTime(timeLeft)}</div>
          <div className="timer-controls">
            <button onClick={toggleTimer} className="start-button">
              {isActive ? "Tạm dừng" : "Bắt đầu"}
            </button>
            <button
              onClick={resetTimer}
              className="start-button reset-button"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="chart-container glassmorphism">
          <h3>Độ tập trung</h3>
          <div className="chart-wrapper">
            <Line options={chartOptions} data={chartData} />
          </div>
        </div>
      </main>

      {/* ===== Avatar (Góc trên phải) ===== */}
      <div className="avatar-container">
        <div className="avatar">U</div>
      </div>

      {/* ===== Toolbar Phải (Tự động ẩn) ===== */}
      <aside className="toolbar-right">
        <div className="toolbar-item">
          <Volume2 /> <span>Âm thanh</span>
        </div>
        <div className="toolbar-item">
          <Image /> <span>Hình ảnh</span>
        </div>
        <div className="toolbar-item">
          <Camera /> <span>Camera</span>
        </div>

        <form onSubmit={handleBackgroundChange} className="bg-form">
          <label htmlFor="bg-url">Đổi ảnh nền</label>
          <input
            id="bg-url"
            type="text"
            placeholder="URL ảnh nền..."
            value={tempUrl}
            onChange={(e) => setTempUrl(e.target.value)}
            className="bg-input"
          />
          <button type="submit" className="bg-button">
            Đổi
          </button>
        </form>
      </aside>

      {/* ===== CSS NẰM TRONG FILE JSX ===== */}
      {/* Đây là cách viết CSS ngay trong file component
        Sử dụng <style jsx global> để style áp dụng cho toàn bộ
        các class chúng ta định nghĩa ở trên.
      */}
      <style jsx global>{`
        /* Thiết lập cơ bản */
        html,
        body {
          margin: 0;
          padding: 0;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            "Helvetica Neue", Arial, sans-serif;
          color: white;
        }

        .study-container {
          height: 100vh;
          width: 100vw;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          background-size: cover;
          background-position: center;
          transition: background-image 0.5s ease-in-out;
        }

        /* ===== Hiệu ứng Glassmorphism ===== */
        .glassmorphism {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px); /* Hỗ trợ Safari */
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
          padding: 2rem;
        }

        /* ===== Sidebar (Trái) & Toolbar (Phải) ===== */
        .sidebar-left,
        .toolbar-right {
          position: fixed;
          top: 0;
          height: 100%;
          display: flex;
          flex-direction: column;
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(5px);
          transition: transform 0.3s ease-in-out;
          z-index: 10;
          padding-top: 5rem;
          box-sizing: border-box; /* Quan trọng */
        }

        /* Sidebar Trái */
        .sidebar-left {
          left: 0;
          width: 80px;
          align-items: center;
          transform: translateX(-65px); /* Ẩn đi, chừa 15px */
        }
        .sidebar-left:hover {
          transform: translateX(0);
        }
        .sidebar-icon {
          padding: 1rem;
          cursor: pointer;
          opacity: 0.7;
          transition: opacity 0.2s, background 0.2s;
          border-radius: 10px;
        }
        .sidebar-icon:hover {
          opacity: 1;
          background: rgba(255, 255, 255, 0.1);
        }

        /* Toolbar Phải */
        .toolbar-right {
          right: 0;
          width: 240px;
          align-items: flex-start;
          padding-left: 1.5rem;
          padding-right: 1rem;
          transform: translateX(220px); /* Ẩn 220px, chừa 20px */
        }
        .toolbar-right:hover {
          transform: translateX(0);
        }
        .toolbar-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 0;
          cursor: pointer;
          opacity: 0.7;
          transition: opacity 0.2s;
        }
        .toolbar-item:hover {
          opacity: 1;
        }

        /* Form đổi nền */
        .bg-form {
          display: flex;
          flex-direction: column;
          width: 100%;
          margin-top: 1rem;
          gap: 0.5rem;
        }
        .bg-form label {
          font-size: 0.9rem;
          font-weight: 500;
        }
        .bg-input {
          padding: 0.5rem;
          border-radius: 5px;
          border: 1px solid #ccc;
          font-size: 0.9rem;
          width: 95%;
          background: rgba(255, 255, 255, 0.8);
          color: #333;
        }
        .bg-button {
          padding: 0.6rem;
          border: none;
          border-radius: 5px;
          background-color: #fff;
          color: #0070f3;
          cursor: pointer;
          font-weight: bold;
          width: 95%;
        }
        .bg-button:hover {
          background-color: #f0f0f0;
        }

        /* ===== Nội dung chính (Giữa) ===== */
        .main-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
          z-index: 1;
        }

        /* Bộ đếm ngược */
        .timer-container {
          text-align: center;
          width: 400px;
        }
        .timer-display {
          font-size: 6rem;
          font-weight: bold;
          text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.3);
        }
        .timer-controls {
          margin-top: 1rem;
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        .start-button {
          padding: 0.75rem 2rem;
          font-size: 1.2rem;
          font-weight: bold;
          color: #333;
          background-color: #fff;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: transform 0.1s, box-shadow 0.2s;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }
        .start-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
        }
        .start-button:active {
          transform: translateY(1px);
        }
        .reset-button {
          background-color: rgba(255, 255, 255, 0.7);
          color: #555;
        }

        /* Biểu đồ */
        .chart-container {
          width: 600px;
          max-width: 90vw;
          height: 300px;
          text-align: center;
        }
        .chart-container h3 {
          margin: 0 0 1rem 0;
          font-weight: 500;
          opacity: 0.9;
        }
        .chart-wrapper {
          height: 220px;
          position: relative;
        }

        /* ===== Avatar (Góc trên phải) ===== */
        .avatar-container {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          z-index: 5;
        }
        .avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background-color: #0070f3;
          color: white;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 1.5rem;
          font-weight: bold;
          cursor: pointer;
          border: 2px solid rgba(255, 255, 255, 0.8);
        }
      `}</style>
    </div>
  );
}