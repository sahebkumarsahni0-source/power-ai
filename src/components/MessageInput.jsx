import { useState } from "react";

function MessageInput({ onSend }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = text.trim();

    if (!message) return;

    onSend(message);
    setText("");
  };

  return (
    <form className="message-input" onSubmit={handleSubmit}>
      <button type="button" className="attach-button">
        +
      </button>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Message My AI..."
      />

      <button type="submit" className="send-button">
        ➤
      </button>
    </form>
  );
}

export default MessageInput;
