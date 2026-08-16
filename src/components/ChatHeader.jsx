function ChatHeader() {
  return (
    <header className="chat-header">
      <div className="avatar">AI</div>

      <div className="chat-info">
        <h2>My AI</h2>
        <span>
          <i></i>
          Online
        </span>
      </div>

      <button className="menu-button">⋮</button>
    </header>
  );
}

export default ChatHeader;
