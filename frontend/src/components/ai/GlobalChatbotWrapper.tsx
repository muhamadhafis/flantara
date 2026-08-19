'use client';

import { usePathname } from 'next/navigation';
import { ChatbotPopup } from './ChatbotPopup';
import { FarmerChatbotPopup } from './FarmerChatbotPopup';

export function GlobalChatbotWrapper() {
  const pathname = usePathname();
  
  // If we are in farmer routes, show FarmerChatbot
  if (pathname?.startsWith('/farmer')) {
    return <FarmerChatbotPopup />;
  }
  
  // Otherwise show the normal Buyer chatbot
  return <ChatbotPopup />;
}
