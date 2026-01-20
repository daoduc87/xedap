import { useState, useRef, useEffect } from "react";
import { Button, Input, Spin, Avatar, Badge, Tooltip, Typography } from "antd";
import {
  SendOutlined,
  RobotOutlined,
  UserOutlined,
  CloseOutlined,
  MessageOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

const { Text } = Typography;

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Reset unread count when opening chat
  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
    }
  }, [isOpen]);

  const formatTime = (timestamp) => {
    return dayjs(timestamp).format("HH:mm");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="flex h-[500px] w-[400px] flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl">
          {/* Header */}
          <div className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 p-4 text-white">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar
                  size={40}
                  icon={<RobotOutlined />}
                  className="border-2 border-white/30 bg-white/20"
                />
                <div>
                  <h3 className="text-lg font-semibold">
                    AI hỗ trợ khách hàng
                  </h3>
                </div>
              </div>
              <Button
                type="text"
                icon={<CloseOutlined />}
                onClick={() => setIsOpen(false)}
                className="rounded-full text-white hover:bg-white/20"
                size="large"
              />
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-gray-50 to-white p-4">
            {messages.map((message, index) => (
              <div
                key={message._id || index}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"} group`}
              >
                <div
                  className={`flex max-w-[80%] items-start gap-2 ${
                    message.sender === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  {message.sender === "bot" && (
                    <img
                      src="https://promete.ai/wp-content/uploads/2023/03/avatar5-1.png"
                      alt="avatar"
                      className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-md"
                    />
                  )}
                  <div className="flex flex-col">
                    <div
                      className={`rounded-2xl px-4 py-3 shadow-sm ${
                        message.sender === "user"
                          ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                          : "border border-gray-200 bg-white"
                      }`}
                    >
                      <p className="whitespace-pre-wrap text-sm leading-relaxed">
                        {message.content}
                      </p>
                    </div>
                    <Text
                      className={`mt-1 text-xs ${
                        message.sender === "user"
                          ? "text-right text-gray-500"
                          : "text-left text-gray-400"
                      }`}
                    >
                      {formatTime(message.timestamp)}
                    </Text>
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-start gap-2">
                  <img
                    src="https://promete.ai/wp-content/uploads/2023/03/avatar5-1.png"
                    alt="avatar"
                    className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-md"
                  />
                  <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-2">
                      <Spin size="small" />
                      <Text className="text-sm text-gray-500">
                        AI đang trả lời...
                      </Text>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-100 bg-white p-4">
            <div className="flex gap-2">
              <Input.TextArea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="💬 Nhập tin nhắn của bạn..."
                autoSize={{ minRows: 1, maxRows: 4 }}
                className="flex-1 rounded-xl border-gray-200 transition-all focus:border-purple-500 focus:shadow-md"
                disabled={isLoading}
                autoFocus
              />
              <Button
                type="primary"
                icon={<SendOutlined />}
                disabled={isLoading || !inputValue.trim()}
                className="rounded-xl border-0 bg-gradient-to-r from-purple-500 to-pink-500 shadow-md transition-all hover:shadow-lg"
                size="large"
              />
            </div>
            <div className="mt-2 flex items-center justify-between">
              <Text className="text-xs text-gray-400">
                💡 Nhấn Enter để gửi, Shift + Enter để xuống dòng
              </Text>
            </div>
          </div>
        </div>
      ) : (
        <Tooltip title="Chat với AI Assistant" placement="left">
          <div className="relative">
            <button
              onClick={() => setIsOpen(true)}
              className="flex h-16 w-16 transform items-center justify-center rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 shadow-xl transition-all duration-300 hover:scale-110 hover:from-purple-600 hover:via-pink-600 hover:to-blue-600 hover:shadow-2xl"
            >
              <MessageOutlined className="text-2xl text-white" />
            </button>
            {unreadCount > 0 && (
              <Badge
                count={unreadCount}
                className="absolute -right-2 -top-2"
                style={{ backgroundColor: "#ff4d4f" }}
              />
            )}
            <div className="absolute -right-1 -top-1 h-4 w-4 animate-pulse rounded-full border-2 border-white bg-green-400"></div>
          </div>
        </Tooltip>
      )}
    </div>
  );
}

export default Chatbot;
