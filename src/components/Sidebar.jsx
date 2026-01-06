import { LayoutDashboard, UserPlus, Users, Printer, LogOut } from 'lucide-react';

// Thêm onLogout vào props nhận từ App.js
const Sidebar = ({ activePage, onNavigate, onLogout }) => {
  const menus = [
    { id: 'dashboard', label: 'Tổng quan', icon: <LayoutDashboard size={20}/> },
    { id: 'new-card', label: 'Tạo thẻ mới', icon: <UserPlus size={20}/> },
    { id: 'management', label: 'Quản lý thẻ', icon: <Users size={20}/> },
    { id: 'print', label: 'In ấn PDF', icon: <Printer size={20}/> },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col shadow-sm">
      <div className="p-8 text-2xl font-black text-red-600 italic">VFHPSEC</div>
      
      <nav className="flex-1 px-4 space-y-1">
        {menus.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all ${
              activePage === item.id 
              ? 'bg-red-600 text-white shadow-lg shadow-red-200' 
              : 'text-gray-500 hover:bg-gray-50 hover:text-red-600'
            }`}
          >
            {item.icon}
            <span className="font-bold text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-gray-50 text-gray-400">
        {/* Gắn hàm onLogout vào sự kiện onClick */}
        <button 
          onClick={onLogout}
          className="w-full flex items-center space-x-3 hover:text-red-600 transition-colors py-2"
        >
          <LogOut size={18} />
          <span className="text-sm font-bold">Đăng xuất</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;