const ChatMessage = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex w-full mb-6 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div className="flex max-w-[85%] gap-3">

        {!isUser && (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white font-semibold">
            AI
          </div>
        )}

        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-7 ${
            isUser
              ? "bg-violet-600 text-white rounded-br-sm"
              : "bg-[#202127] text-gray-200 rounded-bl-sm"
          }`}
        >
          {message.content}
        </div>

        {isUser && (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-700 text-white">
            U
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;