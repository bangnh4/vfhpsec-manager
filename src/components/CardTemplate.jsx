export const CardTemplate = ({ data }) => (
  <div className="w-[350px] h-[200px] bg-white border-2 border-red-600 rounded-3xl p-6 relative shadow-2xl overflow-hidden">
    <div className="flex justify-between items-start">
      <div className="w-16 h-16 bg-gray-100 rounded-full border-2 border-red-500 overflow-hidden">
        <img src={data.avatar || "https://via.placeholder.com/150"} alt="Avatar" />
      </div>
      <div className="text-right">
        <h2 className="text-red-600 font-black italic text-xl">VFHPSEC</h2>
        <p className="text-[8px] font-bold text-gray-400 tracking-tighter uppercase">Security ID Card</p>
      </div>
    </div>
    
    <div className="mt-4">
      <h3 className="text-lg font-black text-gray-800 uppercase">{data.name || "NGUYỄN VĂN A"}</h3>
      <p className="text-blue-700 font-bold text-xs uppercase tracking-widest">{data.position || "Staff"}</p>
    </div>

    <div className="absolute bottom-6 left-6 text-[10px] text-gray-500 font-mono">
      ID: {data.id || "VF-00000"}
    </div>
    
    <div className="absolute bottom-4 right-6">
       {/* Giả lập mã vạch */}
       <div className="flex space-x-0.5 items-end h-8">
          {[2, 4, 1, 3, 2, 4, 1].map((h, i) => (
            <div key={i} className="w-1 bg-black" style={{ height: `${h * 6}px` }}></div>
          ))}
       </div>
    </div>
  </div>
);