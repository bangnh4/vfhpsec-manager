import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  // Trạng thái ban đầu là null hoặc 0 để không hiện số ảo
  const [realData, setRealData] = useState(null);

  useEffect(() => {
    // Bước 1: Log ra console để kiểm tra xem Dashboard đã load chưa
    console.log("VFHPSEC: Dashboard đã được kết nối!");

    // Bước 2: Giả định đây là nơi bạn gọi dữ liệu từ File hoặc API
    // Chúng ta sẽ in ra Console để bạn thấy luồng chạy
    const fetchData = () => {
      console.log("Đang quét dữ liệu thực tế...");
      
      // Sau này dữ liệu thật sẽ đổ vào đây
      const fetchedStats = {
        total: 0, 
        cards: 0,
        status: "Đang đợi kết nối nguồn dữ liệu..."
      };

      console.log("Dữ liệu nhận được:", fetchedStats);
      setRealData(fetchedStats);
    };

    fetchData();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-black text-gray-800 mb-4">HỆ THỐNG VFHPSEC</h1>
      <hr className="mb-6" />
      
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
        <p className="text-yellow-700 font-bold">Trạng thái kết nối:</p>
        <p className="font-mono text-sm">{realData ? realData.status : "Đang kiểm tra..."}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-6 bg-white border rounded-xl">
          <p className="text-sm text-gray-500">TỔNG NHÂN VIÊN (THỰC)</p>
          <p className="text-4xl font-black">{realData?.total || 0}</p>
        </div>
        <div className="p-6 bg-white border rounded-xl">
          <p className="text-sm text-gray-500">THẺ ĐÃ CẤP (THỰC)</p>
          <p className="text-4xl font-black">{realData?.cards || 0}</p>
        </div>
      </div>

      <p className="mt-8 text-xs text-gray-400 italic">
        * Nhấn F12 và chọn tab "Console" để xem chi tiết kết nối dữ liệu.
      </p>
    </div>
  );
};

export default Dashboard;