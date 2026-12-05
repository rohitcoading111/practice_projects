import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import useAiChat from "../hooks/useAiChat";

const ChatWindow = () => {
  const {
    messages,
    loading,
    error,
    sendMessage,
    clearChat,
  } = useAiChat();

  // TODO: ChatInput se message receive karke
  // sendMessage function call karna hai.

  return (
    <div className="flex h-screen flex-col bg-[#111216] text-white">

      {/* Header */}
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">

        <div>
          <h1 className="text-lg font-semibold">
            Notes AI
          </h1>

          <p className="text-xs text-gray-500">
            Your personal AI assistant
          </p>
        </div>

        <button
          onClick={clearChat}
          className="rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
        >
          Clear Chat
        </button>

      </header>

      {/* Messages */}
      <main className="flex-1 overflow-y-auto px-4 py-8">

        <div className="mx-auto max-w-3xl">

          {messages.length === 0 && (
            <div className="flex h-[50vh] flex-col items-center justify-center text-center">

              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600/20 text-2xl">
                ✦
              </div>

              <h2 className="text-2xl font-semibold">
                How can I help you?
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Ask questions, understand concepts or explore ideas.
              </p>

            </div>
          )}

          {messages.map((message, index) => (
            <ChatMessage
              key={index}
              message={message}
            />
          ))}

          {loading && (
            <p className="mb-4 text-sm text-gray-500">
              AI is thinking...
            </p>
          )}

          {error && (
            <p className="mb-4 text-sm text-red-400">
              {error}
            </p>
          )}

        </div>

      </main>

      {/* Input */}
      <footer className="border-t border-white/10 px-4 py-5">

        <div className="mx-auto max-w-3xl">

          <ChatInput
            // TODO: Yahan sendMessage pass karna hai
            loading={loading}
          />

          <p className="mt-3 text-center text-xs text-gray-600">
            AI can make mistakes. Verify important information.
          </p>

        </div>

      </footer>

    </div>
  );
};

export default ChatWindow;