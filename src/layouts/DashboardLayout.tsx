
import Sidebar from "../components/Layout/Sidebar";
import HomeDashboard from "../components/Layout/HomeDashboard"; 

const DashboardLayout = () => {
  return (
    <div className="flex w-full">
      <Sidebar />
      <main className="flex-1 p-8 bg-gray-100 min-h-screen">
        <HomeDashboard />
      </main> 
    </div>
  );
};

export default DashboardLayout;
