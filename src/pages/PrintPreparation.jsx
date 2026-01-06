import React, { useRef, useState, useEffect } from 'react';
import { Printer, Scissors, Loader2 } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';
import { db, auth } from '../firebase-config';
import { ref, onValue } from "firebase/database";

const PrintPreparation = () => {
  const componentRef = useRef();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged(user => {
      if (user) {
        onValue(ref(db, 'registrations'), (snap) => {
          const data = snap.val();
          if (data) {
            const list = Object.keys(data).map(k => ({
              ...data[k], 
              photoData: localStorage.getItem(`temp_photo_${data[k].employeeId}`)
            }));
            setEmployees(list.slice(-4).reverse()); // Lấy 4 người mới nhất (8 thẻ) cho 1 trang A4
          }
          setLoading(false);
        });
      }
    });
    return () => unsubscribeAuth();
  }, []);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onAfterPrint: () => {
      // Xóa ảnh tạm sau khi in thành công
      employees.forEach(e => localStorage.removeItem(`temp_photo_${e.employeeId}`));
      alert("Đã in và dọn dẹp bộ nhớ!");
      window.location.reload();
    }
  });

  return (
    <div className="p-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-black uppercase text-[#1a2a6c]">Dàn trang đối soát (2 liên)</h1>
        <button onClick={handlePrint} className="bg-red-600 text-white px-10 py-4 rounded-[2rem] font-black flex items-center shadow-2xl hover:bg-black transition-all">
          <Printer className="mr-2"/> XUẤT PDF & XOÁ TẠM
        </button>
      </div>

      <div className="bg-gray-800 p-10 rounded-[3rem] overflow-auto flex justify-center shadow-inner">
        <div className="scale-75 origin-top">
          <div ref={componentRef} className="bg-white w-[210mm] min-h-[297mm] p-[10mm] flex flex-col gap-[8mm]">
            {employees.map((emp, i) => (
              <div key={i} className="flex justify-between items-center w-full border-b border-dashed border-gray-200 pb-8">
                {/* Liên 1 & Liên 2 */}
                {['LIÊN XE', 'LIÊN KHÁCH'].map(type => (
                  <div key={type} className="border-2 border-gray-800 rounded-2xl h-[54mm] w-[85.6mm] p-5 flex flex-col justify-between relative bg-white">
                    <div className="flex justify-between items-start">
                      <div>
                        <b className="text-red-600 italic text-[12px] font-black">VFHPSEC</b>
                        <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">{type}</p>
                      </div>
                      {emp.photoData && <img src={emp.photoData} className="w-14 h-14 rounded-lg object-cover border-2 border-gray-50" />}
                    </div>
                    <div className="text-center">
                      <p className="font-black uppercase text-[14px] leading-tight">{emp.fullName}</p>
                      <p className="text-[10px] font-bold text-blue-800 tracking-tighter">ID: {emp.employeeId}</p>
                    </div>
                    <div className="flex justify-between text-[10px] font-black bg-gray-50 p-2 rounded-lg border">
                      <span className="text-gray-400">BIỂN SỐ:</span>
                      <span>{emp.plateNumber || '---'}</span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default PrintPreparation;