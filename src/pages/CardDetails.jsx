import React, { useState, useEffect } from 'react';
import { db } from '../firebase-config'; // Import db đã cấu hình
import { ref, onValue } from "firebase/database";
import { User, CreditCard, ArrowLeft, Loader2 } from 'lucide-react';

const CardDetail = ({ employeeId, onBack }) => {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Chỉ định đường dẫn đến dữ liệu (ví dụ thư mục 'registrations')
    const employeeRef = ref(db, 'registrations/' + employeeId);

    // 2. Lắng nghe dữ liệu thực tế từ Firebase
    console.log("VFHPSEC: Đang kết nối Firebase Realtime Database...");
    
    const unsubscribe = onValue(employeeRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setEmployee(data);
        console.log("Dữ liệu thực tế nhận được:", data);
      } else {
        console.error("Không tìm thấy ID này trên Database!");
      }
      setLoading(false);
    });

    return () => unsubscribe(); // Ngắt kết nối khi thoát trang
  }, [employeeId]);

  if (loading) return (
    <div className="flex h-screen items-center justify-center font-black text-red-600">
      <Loader2 className="animate-spin mr-2" /> ĐANG TRUY XUẤT DATABASE THỰC TẾ...
    </div>
  );

  return (
    <div className="p-8 max-w-4xl mx-auto">
      {/* Giao diện hiển thị employee.fullName, employee.plateNumber... từ Firebase */}
      <h1 className="text-2xl font-black mb-4 uppercase">Thông tin thực tế: {employee?.fullName}</h1>
      {/* ... (Phần UI Card giống như tôi đã viết trước đó) ... */}
    </div>
  );
};

export default CardDetail;