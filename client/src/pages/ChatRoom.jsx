import { useState, useEffect, useRef, useCallback } from "react";
import { useParams } from "react-router-dom";
import chatService from "../services/chatService.js";
import { useAuth } from "../context/AuthContext.jsx";
import Container from "../components/ui/Container.jsx";
import Button from "../components/ui/Button.jsx";

const POLL_INTERVAL_MS = 4000;

function ChatRoom() {
  const { id } = useParams();
  const { user } = useAuth();

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const bottomRef = useRef(null);
  const prevMessageCount = useRef(0);

  const loadMessages = useCallback(async () => {
    const data = await chatService.getMessages(id);
    setMessages(data.messages);
  }, [id]);

  useEffect(() => {
    loadMessages().finally(() => setLoading(false));

    const interval = setInterval(loadMessages, POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [loadMessages]);

  useEffect(() => {
    // Only auto-scroll when a new message actually arrived — not on every
    // poll tick, which creates a new array reference even with identical data.
    if (messages.length > prevMessageCount.current) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
    prevMessageCount.current = messages.length;
  }, [messages]);

  async function handleSend(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const messageText = text;
    setText("");
    await chatService.sendMessage(id, messageText);
    await loadMessages();
  }

  if (loading)
    return <p className="text-center text-gray-400 py-20">Loading...</p>;

  return (
    <Container className="py-10 max-w-2xl">
      <div className="border border-gray-200 rounded-xl flex flex-col h-[70vh]">
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg) => {
            const isMine = msg.sender._id === user.id;
            return (
              <div
                key={msg._id}
                className={`flex ${isMine ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] rounded-xl px-3.5 py-2 text-sm ${
                    isMine
                      ? "bg-primary-700 text-white"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={handleSend}
          className="flex gap-2 border-t border-gray-200 p-3"
        >
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100"
          />
          <Button type="submit">Send</Button>
        </form>
      </div>
    </Container>
  );
}

export default ChatRoom;
