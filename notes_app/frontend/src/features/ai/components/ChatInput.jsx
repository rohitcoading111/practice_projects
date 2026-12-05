import { useState } from "react";
const ChatInput = ({ onSend, loading }) => {
  const [message, setMessage] = useState("");

  const handleForm = (e) => {
    e.preventDefault();

    if (!message.trim()) {
      return;
    }

    onSend(message);
    setMessage("");
  };

  return (
    <form
      onSubmit={handleForm}
      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#202127] p-3"
    >
      <input
        type="text"
        placeholder="Ask anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-gray-500"
      />

      <button
        type="submit"
        disabled={loading || !message.trim()}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white transition hover:bg-violet-700 disabled:opacity-50"
      >
        ↑
      </button>
    </form>
  );
};

export default ChatInput;