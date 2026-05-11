import { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';
import { sendMessageToN8n } from '@/lib/n8n';
import { useAuth } from '@/hooks/useAuth';

interface Message {
  type: 'user' | 'bot';
  text: string;
}

// Split contexts for better performance (prevents unnecessary re-renders)

// Context 1: Open state - changes frequently when user opens/closes chat
interface ChatbotOpenContextType {
  isOpen: boolean;
  openChat: (initialMessage?: string) => void;
  closeChat: () => void;
}

// Context 2: Messages and loading - changes during conversation
interface ChatbotMessagesContextType {
  messages: Message[];
  isLoading: boolean;
  sendMessage: (text: string) => Promise<void>;
}

const ChatbotOpenContext = createContext<ChatbotOpenContextType | undefined>(undefined);
const ChatbotMessagesContext = createContext<ChatbotMessagesContextType | undefined>(undefined);

export const ChatbotProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isLoading) return;

      // Add user message
      setMessages((prev) => [...prev, { type: 'user', text }]);
      setIsLoading(true);

      try {
        const userId = user?.id || 'guest';
        const response = await sendMessageToN8n(userId, text);

        if (response && response.answer) {
          setMessages((prev) => [...prev, { type: 'bot', text: response.answer }]);
        } else {
          setMessages((prev) => [
            ...prev,
            { type: 'bot', text: '죄송합니다. 답변 형식이 올바르지 않습니다.' },
          ]);
        }
      } catch (error) {
        console.error('Chatbot Error:', error);
        setMessages((prev) => [
          ...prev,
          { type: 'bot', text: '죄송합니다. 연결에 실패했습니다. (잠시 후 다시 시도해주세요)' },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [user?.id, isLoading]
  );

  const openChat = useCallback(
    (initialMessage?: string) => {
      setIsOpen(true);
      if (initialMessage) {
        sendMessage(initialMessage);
      }
    },
    [sendMessage]
  );

  const closeChat = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Memoize context values to prevent unnecessary re-renders
  const openContextValue = useMemo(
    () => ({
      isOpen,
      openChat,
      closeChat,
    }),
    [isOpen, openChat, closeChat]
  );

  const messagesContextValue = useMemo(
    () => ({
      messages,
      isLoading,
      sendMessage,
    }),
    [messages, isLoading, sendMessage]
  );

  return (
    <ChatbotOpenContext.Provider value={openContextValue}>
      <ChatbotMessagesContext.Provider value={messagesContextValue}>
        {children}
      </ChatbotMessagesContext.Provider>
    </ChatbotOpenContext.Provider>
  );
};

// Hook for components that only need open/close functionality (like FAB button)
export const useChatbotOpen = () => {
  const context = useContext(ChatbotOpenContext);
  if (context === undefined) {
    throw new Error('useChatbotOpen must be used within a ChatbotProvider');
  }
  return context;
};

// Hook for components that need messages and send functionality (like chat UI)
export const useChatbotMessages = () => {
  const context = useContext(ChatbotMessagesContext);
  if (context === undefined) {
    throw new Error('useChatbotMessages must be used within a ChatbotProvider');
  }
  return context;
};

// Combined hook for backwards compatibility
export const useChatbot = () => {
  const openContext = useChatbotOpen();
  const messagesContext = useChatbotMessages();

  return {
    ...openContext,
    ...messagesContext,
  };
};
