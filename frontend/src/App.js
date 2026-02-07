import { useState } from "react";
import "./App.css";

import HomeTab from "./tabs/HomeTab";
import MessagesTab from "./tabs/MessagesTab";
import DetectionTab from "./tabs/DetectionTab";
import HarmIndexTab from "./tabs/HarmIndexTab";
import ExplanationTab from "./tabs/ExplanationTab";
import AdminTab from "./tabs/Admintab";

function App() {
  const [activeTab, setActiveTab] = useState("home");

  const renderTab = () => {
    switch (activeTab) {
      case "home": return <HomeTab />;
      case "messages": return <MessagesTab />;
      case "detection": return <DetectionTab />;
      case "harm": return <HarmIndexTab />;
      case "explain": return <ExplanationTab />;
      case "admin": return <AdminTab />;
      default: return <HomeTab />;
    }
  };

  return (
    <div className="app-container">
      {/* SIDEBAR */}
      <div className="sidebar">
        <h2 className="logo">RiskGuard AI</h2>

        <button onClick={() => setActiveTab("home")}>🏠 Home</button>
        <button onClick={() => setActiveTab("messages")}>💬 Messages</button>
        <button onClick={() => setActiveTab("detection")}>🔍 Detection</button>
        <button onClick={() => setActiveTab("harm")}>⚠ Harm Index</button>
        <button onClick={() => setActiveTab("explain")}>📄 Explanation</button>
        <button onClick={() => setActiveTab("admin")}>🛡 Admin</button>
      </div>

      {/* MAIN CONTENT */}
      <div className="content">
        {renderTab()}
      </div>
    </div>
  );
}

export default App;


