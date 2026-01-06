import React, { useState, useEffect } from 'react';
import { db } from '../firebase-config'; // Đảm bảo đường dẫn này đúng với file config của bạn
import { collection, onSnapshot } from 'firebase/firestore';

const Dashboard = () => {
  const [realData, setRealData] = useState({
    total: 0,
    cards: 0,
    status: "Đang tải dữ liệu..."
  });

  useEffect(() => {
    console.log("VFHPSEC: Đang thiết lập kết nối dữ liệu thời gian thực...");

    // Tham chiếu tới collection 'employees' (hoặc tên bạn đặt trong Firebase)
    const employeesCol = collection(db, 'employees');

    // Sử dụng onSnapshot để cập nhật dữ liệu ngay lập tức khi có thay đổi trên Firebase
    const unsubscribe = onSnapshot(employeesCol, (snapshot) => {
      const totalCount = snapshot.size; // Tổng số bản ghi
      
      // Giả sử mỗi bản ghi là 1 thẻ đã cấp, nếu bạn có logic khác hãy chỉnh ở đây
      const cardsCount = snapshot.docs.filter(doc => doc.data().cardId).length;

      console.log(`Cập nhật: Tìm thấy ${totalCount} nhân viên.`);
      
      setRealData({
        total: totalCount,
        cards: totalCount, // Thường trong dự án này 1 người = 1 thẻ
        status: "Đã kết nối dữ liệu thực tế (Firebase Online)"
      });
    }, (error) => {
      console.error("Lỗi kết nối Firebase:", error);
      setRealData(prev => ({ ...prev, status: "Lỗi kết nối nguồn dữ liệu!" }));
    });

    // Ngắt kết nối khi component bị hủy
    return () => unsubscribe();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-black text-gray-800 mb-4">HỆ THỐNG VFHPSEC</h1>
      <hr className="mb-6" />
      
      <div className={`border-l-4 p-4 mb-6 ${realData.status.includes('Lỗi') ? 'bg-red-50 border-red-400' : 'bg-green-50 border-green-400'}`}>
        <p className={`font-bold ${realData.status.includes('Lỗi') ? 'text-red-700' : 'text-green-700'}`}>Trạng thái hệ thống:</p>
        <p className="font-mono text-sm">{realData.status}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-6 bg-white border rounded-xl shadow-sm">
          <p className="text-sm text-gray-500 font-bold">TỔNG NHÂN VIÊN TRÊN HỆ THỐNG</p>
          <p className="text-5xl font-black text-blue-600">{realData.total}</p>
          <p className="text-xs text-gray-400 mt-2">Dữ liệu thời gian thực từ Cloud Firestore</p>
        </div>
        <div className="p-6 bg-white border rounded-xl shadow-sm">
          <p className="text-sm text-gray-500 font-bold">THẺ ĐỊNH DANH ĐÃ CẤP</p>
          <p className="text-5xl font-black text-orange-500">{realData.cards}</p>
          <p className="text-xs text-gray-400 mt-2">Đã bao gồm định danh 2 liên</p>
        </div>
      </div>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300">
        <h3 className="text-sm font-bold text-gray-600 mb-2">Thông báo vận hành:</h3>
        <ul className="text-xs text-gray-500 list-disc ml-5 space-y-1">
          <li>Hệ thống đang hoạt động trên Cloud Singapore (asia-southeast1).</li>
          <li>Mọi thay đổi trên App Android hoặc Web sẽ cập nhật về đây sau 0.5 giây.</li>
          <li>Khi in thẻ, vui lòng kiểm tra kỹ thông tin Biển số xe và ID.</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;