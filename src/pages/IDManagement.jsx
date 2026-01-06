import React, { useState, useEffect } from 'react';
import { Search, Download, Trash2, Edit2, Loader2, AlertCircle } from 'lucide-react';
import { db, auth } from '../firebase-config'; // Đảm bảo import cả auth
import { ref, onValue, remove } from "firebase/database";

const IDManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    // 1. Kiểm tra nếu chưa đăng nhập thì không gọi Firebase để tránh lỗi Permission
    if (!auth.currentUser) {
      setError("Phiên làm việc hết hạn. Vui lòng đăng nhập lại.");
      setLoading(false);
      return;
    }

    // 2. Trỏ đúng vào nhánh dữ liệu của bạn (kiểm tra lại tên 'registrations' trên Console)
    const dbRef = ref(db, 'registrations');
    
    console.log("VFHPSEC: Đang tải dữ liệu thực tế cho User:", auth.currentUser.email);
    
    const unsubscribe = onValue(dbRef, (snapshot) => {
      try {
        const data = snapshot.val();
        if (data) {
          const firebaseList = Object.keys(data).map(key => ({
            id: key,
            ...data[key]
          }));
          setEmployees(firebaseList);
        } else {
          setEmployees([]);
        }
        setError(null);
      } catch (err) {
        setError("Không thể xử lý dữ liệu từ máy chủ.");
      } finally {
        setLoading(false);
      }
    }, (firebaseError) => {
      // Bắt lỗi Rules (Permission Denied) hoặc Network
      console.error("Firebase Error:", firebaseError.code);
      setError(`Lỗi Firebase: ${firebaseError.code === 'PERMISSION_DENIED' ? 'Bạn không có quyền xem dữ liệu này.' : firebaseError.message}`);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = (id, name) => {
    if (window.confirm(`Xác nhận xóa thẻ của nhân viên: ${name}?`)) {
      remove(ref(db, `registrations/${id}`))
        .catch(err => alert("Lỗi khi xóa: " + err.message));
    }
  };

  const filteredData = employees.filter(emp => 
    emp.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.employeeId?.includes(searchTerm)
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-black text-[#1a2a6c] uppercase tracking-tight">Quản lý định danh VFHPSEC</h1>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Dữ liệu thời gian thực (Singapore Region)</p>
        </div>
        <div className="flex space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-300" size={18} />
            <input 
              className="pl-10 pr-4 py-2.5 bg-white border border-gray-100 rounded-xl text-sm focus:ring-2 focus:ring-[#1a2a6c] outline-none w-72 shadow-sm transition-all" 
              placeholder="Tìm kiếm tên hoặc mã ID..." 
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="bg-[#1a2a6c] text-white px-6 py-2.5 rounded-xl font-bold flex items-center text-sm shadow-lg shadow-blue-900/20 hover:bg-[#0f1a45] transition-all">
            <Download size={16} className="mr-2" /> Xuất PDF
          </button>
        </div>
      </div>

      {/* Thông báo lỗi nếu có */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center text-red-600 text-sm font-bold">
          <AlertCircle size={20} className="mr-3" />
          {error}
        </div>
      )}

      {/* Bảng */}
      <div className="bg-white rounded-[2rem] border border-gray-50 shadow-xl shadow-gray-200/50 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Nhân sự</th>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Mã định danh</th>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Thông tin xe</th>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Trạng thái</th>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr>
                <td colSpan="5" className="p-32 text-center">
                  <div className="flex flex-col items-center">
                    <Loader2 className="animate-spin text-[#1a2a6c] mb-4" size={40} />
                    <p className="text-gray-400 font-bold text-sm tracking-widest uppercase animate-pulse">Đang truy vấn Database...</p>
                  </div>
                </td>
              </tr>
            ) : filteredData.length > 0 ? (
              filteredData.map((emp) => (
                <tr key={emp.id} className="hover:bg-blue-50/30 transition-all group">
                  <td className="px-8 py-5 flex items-center space-x-4">
                    <div className="w-11 h-11 bg-gradient-to-br from-[#1a2a6c] to-[#b21f1f] text-white rounded-2xl flex items-center justify-center font-black shadow-md shadow-blue-900/20 group-hover:scale-110 transition-transform">
                      {emp.fullName?.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 leading-none">{emp.fullName}</p>
                      <p className="text-[10px] text-gray-400 mt-1 font-medium">{emp.email || 'No email'}</p>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg font-mono text-xs font-bold tracking-tighter italic">
                      {emp.employeeId}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-sm font-bold text-gray-700">{emp.plateNumber || '---'}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                      <span className="text-green-600 text-[10px] font-black uppercase tracking-widest">Active</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-all">
                      <button className="p-2.5 text-gray-400 hover:text-[#1a2a6c] hover:bg-white rounded-xl shadow-sm border border-transparent hover:border-gray-100 transition-all">
                        <Edit2 size={16}/>
                      </button>
                      <button 
                        onClick={() => handleDelete(emp.id, emp.fullName)}
                        className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-white rounded-xl shadow-sm border border-transparent hover:border-gray-100 transition-all"
                      >
                        <Trash2 size={16}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-32 text-center text-gray-300 font-medium italic">
                  Chưa có dữ liệu nào trong mục Registrations.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IDManagement;