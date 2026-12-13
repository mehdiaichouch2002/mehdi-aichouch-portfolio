import { useState, useRef, useEffect, useCallback } from "react";
import { streamChatResponse } from "../services/chatService";
import { useLanguage } from "../context/LanguageContext";
import { quotaBlock, recordQuestion, recordSiteEmpty } from "../lib/chatQuota";

const useChat = () => {
  const { t } = useLanguage();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streaming]);

  // Accepts an optional text (e.g. a suggested question); otherwise sends the input
  const sendMessage = useCallback(async (override) => {
    const text = (typeof override === "string" ? override : input).trim();
    if (!text || streaming) return;
    setInput("");

    const history = [...messages];
    const userMsg = { role: "user", content: text };
    const apiMessages = [...history, userMsg];

    // Checked before any request: a capped visitor costs the shared quota nothing
    const blocked = quotaBlock();
    if (blocked) {
      const key = blocked === "daily_limit" ? "dailyLimit" : "visitorLimit";
      setMessages([...apiMessages, { role: "assistant", content: t(`chat.errors.${key}`) }]);
      return;
    }
    recordQuestion();

    setMessages([...apiMessages, { role: "assistant", content: "" }]);
    setStreaming(true);

    try {
      let accumulated = "";
      for await (const chunk of streamChatResponse(apiMessages)) {
        accumulated += chunk;
        setMessages([
          ...apiMessages,
          { role: "assistant", content: accumulated },
        ]);
      }
      if (!accumulated) throw new Error("Empty response from model");
    } catch (err) {
      console.error("[AI chat]", err);
      if (err.message === "daily_limit") recordSiteEmpty();
      const key = { daily_limit: "dailyLimit", rate_limit: "rateLimit" }[err.message] ?? "generic";
      setMessages([...apiMessages, { role: "assistant", content: t(`chat.errors.${key}`) }]);
    } finally {
      setStreaming(false);
    }
  }, [input, streaming, messages, t]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    },
    [sendMessage]
  );

  return {
    messages,
    input,
    setInput,
    streaming,
    sendMessage,
    handleKeyDown,
    messagesEndRef,
  };
};

export default useChat;
