function Message({ text, sender = "ai", time = "Now" }) {
  return (
    <div className={`message-row ${sender}`}>
      <div className="message-bubble">
        <p>{text}</p>
        <span>{time}</span>
      </div>
    </div>
  );
}

export default Message;
