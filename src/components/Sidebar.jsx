import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar({ chats, onNewChat, onSelectChat, activeChat }) {
  return (
    <aside className="sidebar">
      {/* =========================
          TOP / BRAND
      ========================== */}
      <div className="sidebar-top">
        <div className="brand">
          <div className="brand-icon">AI</div>

          <div>
            <h2>Power AI</h2>
            <span>Personal Assistant</span>
          </div>
        </div>

        {/* New Chat */}
        <button className="new-chat-button" onClick={onNewChat}>
          <span>＋</span>
          New Chat
        </button>
      </div>

      {/* =========================
          CHAT HISTORY
      ========================== */}
      <div className="chat-history">
        <p className="history-title">Recent Chats</p>

        {chats.length === 0 ? (
          <div className="empty-history">
            <span>💬</span>
            <p>No chats yet</p>
          </div>
        ) : (
          chats.map((chat) => (
            <button
              key={chat.id}
              className={`history-item ${
                activeChat === chat.id ? "active" : ""
              }`}
              onClick={() => onSelectChat(chat.id)}
            >
              <span className="history-icon">💬</span>

              <span className="history-text">{chat.title}</span>
            </button>
          ))
        )}
      </div>

      {/* =========================
          SIDEBAR BOTTOM
      ========================== */}
      <div className="sidebar-bottom">
        {/* Home */}
        <Link to="/" className="sidebar-option">
          <span>🏠</span>
          <span>Home</span>
        </Link>

        {/* Settings */}
        <Link to="/settings" className="sidebar-option">
          <span>⚙️</span>
          <span>Settings</span>
        </Link>

        {/* Profile */}
        <Link to="/profile" className="sidebar-option">
          <span>👤</span>
          <span>Profile</span>
        </Link>
      </div>
    </aside>
  );
}

export default Sidebar;
