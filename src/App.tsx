import { useState } from "react";
import LandingPage from "./components/LandingPage";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import DashboardLayout from "./components/DashboardLayout";
import DashboardPage from "./components/pages/DashboardPage";
import UsersPage from "./components/pages/UsersPage";
import DevicesPage from "./components/pages/DevicesPage";
import ImportDevicePage from "./components/pages/ImportDevicePage";
import ProfilePage from "./components/pages/ProfilePage";

type View = "landing" | "login" | "register" | "dashboard";

export default function App() {
  const [currentView, setCurrentView] = useState<View>("landing");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");

  const handleNavigate = (view: View | string) => {
    if (view === "landing" || view === "login" || view === "register" || view === "dashboard") {
      setCurrentView(view);
    } else {
      // Navigate to different pages within dashboard
      setCurrentPage(view);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentView("dashboard");
    setCurrentPage("dashboard");
  };

  const handleRegister = () => {
    setIsLoggedIn(true);
    setCurrentView("dashboard");
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView("landing");
    setCurrentPage("dashboard");
  };

  // Render page content based on currentPage
  const renderPageContent = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage />;
      case "users":
        return <UsersPage />;
      case "devices":
        return <DevicesPage />;
      case "import-device":
        return <ImportDevicePage />;
      case "import-data":
        return (
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h1 className="text-3xl text-gray-900 mb-4">Import dữ liệu</h1>
            <p className="text-gray-600">Chức năng import dữ liệu sẽ được phát triển sớm...</p>
          </div>
        );
      case "query":
        return (
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h1 className="text-3xl text-gray-900 mb-4">Truy vấn</h1>
            <p className="text-gray-600">Chức năng truy vấn thiết bị và dữ liệu sẽ được phát triển sớm...</p>
          </div>
        );
      case "revenue":
        return (
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h1 className="text-3xl text-gray-900 mb-4">Doanh thu</h1>
            <p className="text-gray-600">Chức năng xem doanh thu sẽ được phát triển sớm...</p>
          </div>
        );
      case "charts":
        return (
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h1 className="text-3xl text-gray-900 mb-4">Biểu đồ thiết bị</h1>
            <p className="text-gray-600">Chức năng xem biểu đồ thiết bị sẽ được phát triển sớm...</p>
          </div>
        );
      case "profile":
        return <ProfilePage />;
      case "settings":
        return (
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h1 className="text-3xl text-gray-900 mb-4">Cài đặt</h1>
            <p className="text-gray-600">Chức năng cài đặt sẽ được phát triển sớm...</p>
          </div>
        );
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="size-full">
      {!isLoggedIn ? (
        <>
          {currentView === "landing" && <LandingPage onNavigate={handleNavigate} />}
          {currentView === "login" && <LoginPage onNavigate={handleNavigate} onLogin={handleLogin} />}
          {currentView === "register" && <RegisterPage onNavigate={handleNavigate} onRegister={handleRegister} />}
        </>
      ) : (
        <DashboardLayout
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        >
          {renderPageContent()}
        </DashboardLayout>
      )}
    </div>
  );
}
