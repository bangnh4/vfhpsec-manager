import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import NewCard from './pages/NewCard';
import Management from './pages/IDManagement';
import CardDetail from './pages/CardDetails';
// 1. Import trang In ấn mới của bạn
import PrintPreparation from './pages/PrintPreparation'; 
import Login from './pages/Login';
import { auth } from './firebase-config';
import { onAuthStateChanged, signOut } from "firebase/auth";

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    if (window.confirm("Đăng xuất khỏi VFHPSEC?")) {
      await signOut(auth);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'new-card':
        return <NewCard />;
      case 'management':
        return (
          <Management 
            onViewDetail={(id) => {
              setSelectedEmployeeId(id);
              setCurrentPage('card-detail');
            }} 
          />
        );
      case 'card-detail':
        return <CardDetail employeeId={selectedEmployeeId} onBack={() => setCurrentPage('management')} />;
      
      // 2. Gán trang Print vào Case 'print'
      case 'print':
        return <PrintPreparation />;

      default:
        return <Dashboard />;
    }
  };

  if (isLoading) return <div className="h-screen flex items-center justify-center font-black text-[#1a2a6c]">VFHPSEC LOADING...</div>;
  if (!user) return <Login onLoginSuccess={() => setCurrentPage('dashboard')} />;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        activePage={currentPage} 
        onNavigate={(page) => setCurrentPage(page)} 
        onLogout={handleLogout}
      />
      <main className="flex-1 overflow-y-auto">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;