import React, { useState } from 'react';
import { Camera, User, CreditCard, Loader2 } from 'lucide-react';
import { db } from '../firebase-config'; 
import { ref, set } from "firebase/database";

const NewCard = () => {
  const [formData, setFormData] = useState({ fullName: '', employeeId: '', plateNumber: '' });
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // Đẩy thông tin text lên Realtime Database
      await set(ref(db, `registrations/${formData.employeeId}`), {
        ...formData,
        createdAt: new Date().toISOString(),
        status: 'active'
      });
      // Lưu ảnh vào LocalStorage của trình duyệt (không tốn dung lượng DB)
      if (imagePreview) localStorage.setItem(`temp_photo_${formData.employeeId}`, imagePreview);
      
      alert("Đăng ký thành công!");
      setFormData({ fullName: '', employeeId: '', plateNumber: '' });
      setImagePreview(null);
    } catch (error) { alert("Lỗi kết nối Firebase!"); }
    finally { setIsSubmitting(false); }
  };

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-2xl font-black mb-8 uppercase text-[#1a2a6c]">Đăng ký mới - VFHPSEC</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
        <div className="flex flex-col items-center">
          <div className="w-48 h-48 bg-gray-50 rounded-3xl overflow-hidden border-4 border-white shadow-xl relative">
            {imagePreview ? <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" /> : <User size={64} className="m-auto mt-12 text-gray-200"/>}
            <label className="absolute bottom-2 right-2 bg-[#1a2a6c] text-white p-3 rounded-xl cursor-pointer hover:scale-110 transition-all shadow-lg">
              <Camera size={20}/><input type="file" className="hidden" accept="image/*" onChange={handleImageChange}/>
            </label>
          </div>
          <p className="mt-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Ảnh chân dung</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input placeholder="Họ và tên" className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-[#1a2a6c]" onChange={e => setFormData({...formData, fullName: e.target.value})} value={formData.fullName} required />
          <input placeholder="Mã nhân viên (ID)" className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-[#1a2a6c]" onChange={e => setFormData({...formData, employeeId: e.target.value})} value={formData.employeeId} required />
          <input placeholder="Biển số xe" className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-[#1a2a6c]" onChange={e => setFormData({...formData, plateNumber: e.target.value})} value={formData.plateNumber} />
          <button disabled={isSubmitting} className="w-full bg-[#1a2a6c] text-white py-5 rounded-2xl font-black flex justify-center uppercase shadow-xl shadow-blue-900/20 active:scale-95 transition-all">
            {isSubmitting ? <Loader2 className="animate-spin" /> : <><CreditCard className="mr-2"/> Lưu thông tin</>}
          </button>
        </form>
      </div>
    </div>
  );
};
export default NewCard;