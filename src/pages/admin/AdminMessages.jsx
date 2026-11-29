

// import React, { useState, useEffect, useRef } from 'react';
// import {
//   Send,
//   MessageCircle,
//   Search,
//   Loader2,
//   Mail,
//   ArrowLeft,
//   Check,
//   CheckCheck,
//   RefreshCw,
//   X,
// } from 'lucide-react';

// import { adminService } from '../../services/admin';
// import chatService from '../../services/chat';
// import { useAuthStore } from '../../store/authStore';
// import toast from 'react-hot-toast';

// const AdminMessages = () => {
//   const { user } = useAuthStore();

//   const [conversations, setConversations] = useState([]);
//   const [selectedConversation, setSelectedConversation] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState('');
//   const [sending, setSending] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [messagesLoading, setMessagesLoading] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [showSidebar, setShowSidebar] = useState(true);

//   const messagesEndRef = useRef(null);
//   const messageInputRef = useRef(null);
//   const selectedUserRef = useRef(null);

//   useEffect(() => {
//     loadConversations();
//   }, []);

//   useEffect(() => {
//     if (selectedConversation?.other_user_id) {
//       selectedUserRef.current = selectedConversation.other_user_id;
//       loadMessages(selectedConversation.other_user_id);
//     } else {
//       selectedUserRef.current = null;
//       setMessages([]);
//     }
//   }, [selectedConversation]);

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({
//       behavior: 'smooth',
//       block: 'end',
//     });
//   };

//   const loadConversations = async () => {
//     setLoading(true);

//     try {
//       const data = await chatService.getConversations();
//       const list = Array.isArray(data) ? data : [];

//       setConversations(list);

//       if (list.length > 0 && !selectedConversation) {
//         setSelectedConversation(list[0]);
//         setShowSidebar(false);
//       }
//     } catch (error) {
//       console.error('Failed to load conversations:', error);
//       toast.error('Failed to load conversations');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadMessages = async (userId) => {
//     setMessagesLoading(true);

//     try {
//       const data = await chatService.getMessages(userId);

//       // Prevent an older request from replacing the selected chat.
//       if (selectedUserRef.current !== userId) return;

//       setMessages(Array.isArray(data) ? data : []);

//       await chatService.markAsRead(userId);

//       setConversations(prev =>
//         prev.map(conv =>
//           conv.other_user_id === userId
//             ? { ...conv, unread_count: 0 }
//             : conv
//         )
//       );
//     } catch (error) {
//       console.error('Failed to load messages:', error);
//     } finally {
//       if (selectedUserRef.current === userId) {
//         setMessagesLoading(false);
//       }
//     }
//   };

//   const handleSelectConversation = (conversation) => {
//     setSelectedConversation(conversation);
//     setShowSidebar(false);
//     setMessages([]);
//   };

//   const handleBackToConversations = () => {
//     setShowSidebar(true);
//   };

//   const handleSendMessage = async () => {
//     if (
//       !selectedConversation ||
//       !newMessage.trim() ||
//       sending
//     ) {
//       return;
//     }

//     const messageText = newMessage.trim();
//     const recipientId = selectedConversation.other_user_id;

//     setSending(true);
//     setNewMessage('');

//     try {
//       const message = await chatService.sendMessage(
//         recipientId,
//         messageText,
//         'text'
//       );

//       if (selectedUserRef.current === recipientId) {
//         setMessages(prev => [...prev, message]);
//       }

//       setConversations(prev =>
//         prev.map(conv =>
//           conv.other_user_id === recipientId
//             ? {
//                 ...conv,
//                 last_message: messageText,
//                 last_message_time: message.created_at,
//               }
//             : conv
//         )
//       );

//       setTimeout(scrollToBottom, 100);
//     } catch (error) {
//       console.error('Failed to send message:', error);
//       toast.error('Failed to send message');
//       setNewMessage(messageText);
//     } finally {
//       setSending(false);
//       messageInputRef.current?.focus();
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       handleSendMessage();
//     }
//   };

//   const formatMessageTime = (timestamp) => {
//     if (!timestamp) return '';

//     const date = new Date(timestamp);

//     if (Number.isNaN(date.getTime())) return '';

//     const now = new Date();
//     const diff = now - date;

//     if (diff < 24 * 60 * 60 * 1000) {
//       return date.toLocaleTimeString([], {
//         hour: '2-digit',
//         minute: '2-digit',
//       });
//     }

//     if (date.toDateString() === now.toDateString()) {
//       return date.toLocaleTimeString([], {
//         hour: '2-digit',
//         minute: '2-digit',
//       });
//     }

//     return date.toLocaleDateString([], {
//       day: 'numeric',
//       month: 'short',
//     });
//   };

//   const getInitials = (name) => {
//     if (!name) return 'U';

//     return name
//       .trim()
//       .split(/\s+/)
//       .slice(0, 2)
//       .map(part => part.charAt(0).toUpperCase())
//       .join('');
//   };

//   const filteredConversations = conversations.filter(conv =>
//     conv.other_user_name?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const isOwnMessage = (msg) =>
//     String(msg.sender_id) === String(user?.id);

//   if (loading) {
//     return (
//       <div className="min-h-[60vh] flex flex-col justify-center items-center gap-3">
//         <Loader2 className="h-9 w-9 animate-spin text-brand-orange" />
//         <p className="text-sm text-gray-500">Loading conversations...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full min-w-0 bg-gray-50 dark:bg-gray-900">

//       <div className="
//         w-full max-w-7xl mx-auto
//         px-0 sm:px-4 lg:px-8
//         py-0 sm:py-4 lg:py-6
//       ">

//         <div className="
//           bg-white dark:bg-gray-800
//           sm:rounded-2xl sm:shadow-sm
//           overflow-hidden
//           flex
//           h-[calc(100dvh-64px)]
//           min-h-[450px]
//           sm:h-[85vh]
//           sm:min-h-[550px]
//         ">

//           {/* CONVERSATIONS SIDEBAR */}

//           <div className={`
//             ${showSidebar ? 'flex' : 'hidden'}
//             md:flex
//             w-full md:w-80 lg:w-96
//             shrink-0
//             border-r border-gray-200 dark:border-gray-700
//             flex-col
//             min-h-0
//             bg-white dark:bg-gray-800
//           `}>

//             {/* Sidebar Header */}

//             <div className="
//               p-4 sm:p-5
//               bg-brand-orange
//               shrink-0
//             ">
//               <div className="flex items-center justify-between">

//                 <div>
//                   <h2 className="font-bold text-white text-lg sm:text-xl">
//                     User Messages
//                   </h2>

//                   <p className="text-xs text-orange-100 mt-1">
//                     Conversations with users
//                   </p>
//                 </div>

//                 <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
//                   <Mail className="h-5 w-5 text-white" />
//                 </div>

//               </div>
//             </div>

//             {/* Search */}

//             <div className="p-3 sm:p-4 shrink-0">

//               <div className="relative">

//                 <Search className="
//                   absolute left-3 top-1/2
//                   -translate-y-1/2
//                   h-4 w-4 text-gray-400
//                 " />

//                 <input
//                   type="text"
//                   placeholder="Search users..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="
//                     w-full pl-10 pr-10 py-3
//                     text-sm
//                     border border-gray-200 dark:border-gray-600
//                     rounded-xl
//                     focus:ring-2 focus:ring-brand-orange
//                     focus:border-brand-orange
//                     outline-none
//                     bg-gray-50 dark:bg-gray-700
//                     text-gray-900 dark:text-white
//                     placeholder-gray-400
//                   "
//                 />

//                 {searchTerm && (
//                   <button
//                     type="button"
//                     onClick={() => setSearchTerm('')}
//                     className="
//                       absolute right-3 top-1/2
//                       -translate-y-1/2
//                       text-gray-400
//                       p-1
//                     "
//                     aria-label="Clear search"
//                   >
//                     <X className="h-4 w-4" />
//                   </button>
//                 )}

//               </div>
//             </div>

//             {/* Conversation List */}

//             <div className="
//               flex-1 min-h-0
//               overflow-y-auto
//               overscroll-contain
//             ">

//               {filteredConversations.length === 0 ? (

//                 <div className="
//                   flex flex-col items-center
//                   justify-center
//                   text-center
//                   p-8
//                   min-h-[250px]
//                   text-gray-500 dark:text-gray-400
//                 ">

//                   <MessageCircle className="h-14 w-14 mb-3 opacity-40" />

//                   <p className="font-semibold">
//                     {searchTerm
//                       ? 'No users found'
//                       : 'No conversations yet'}
//                   </p>

//                   <p className="text-sm mt-2 max-w-xs">
//                     {searchTerm
//                       ? 'Try searching with another name.'
//                       : 'Users will appear here when they message you.'}
//                   </p>

//                   <button
//                     onClick={loadConversations}
//                     className="
//                       mt-4 flex items-center gap-2
//                       text-sm font-medium
//                       text-brand-orange
//                     "
//                   >
//                     <RefreshCw className="h-4 w-4" />
//                     Refresh
//                   </button>

//                 </div>

//               ) : (

//                 filteredConversations.map((conv) => (

//                   <button
//                     key={conv.id}
//                     type="button"
//                     onClick={() => handleSelectConversation(conv)}
//                     className={`
//                       w-full
//                       p-3 sm:p-4
//                       flex items-center gap-3
//                       text-left
//                       border-b border-gray-100 dark:border-gray-700
//                       transition-colors
//                       active:bg-orange-50 dark:active:bg-gray-700
//                       hover:bg-gray-50 dark:hover:bg-gray-700
//                       ${
//                         selectedConversation?.id === conv.id
//                           ? 'bg-orange-50 dark:bg-gray-700'
//                           : ''
//                       }
//                     `}
//                   >

//                     {/* Avatar */}

//                     <div className="relative shrink-0">

//                       <div className="
//                         w-12 h-12 sm:w-14 sm:h-14
//                         rounded-full
//                         bg-gradient-to-br from-brand-orange to-orange-500
//                         flex items-center justify-center
//                         text-white font-bold text-lg
//                       ">
//                         {getInitials(conv.other_user_name)}
//                       </div>

//                       <div className="
//                         absolute bottom-0 right-0
//                         w-3.5 h-3.5
//                         bg-green-500
//                         rounded-full
//                         border-2 border-white
//                       " />

//                     </div>

//                     {/* Conversation Details */}

//                     <div className="flex-1 min-w-0">

//                       <div className="flex justify-between items-center gap-2">

//                         <p className="
//                           font-semibold
//                           text-sm sm:text-base
//                           text-gray-900 dark:text-white
//                           truncate
//                         ">
//                           {conv.other_user_name || 'Unknown user'}
//                         </p>

//                         {conv.last_message_time && (
//                           <span className="
//                             text-[10px] sm:text-xs
//                             text-gray-400
//                             shrink-0
//                           ">
//                             {formatMessageTime(conv.last_message_time)}
//                           </span>
//                         )}

//                       </div>

//                       <p className="
//                         text-sm
//                         text-gray-500 dark:text-gray-400
//                         truncate mt-1
//                       ">
//                         {conv.last_message || 'Tap to start chatting'}
//                       </p>

//                     </div>

//                     {/* Unread Badge */}

//                     {conv.unread_count > 0 && (
//                       <span className="
//                         min-w-5 h-5 px-1
//                         bg-brand-orange
//                         rounded-full
//                         text-xs text-white
//                         flex items-center justify-center
//                         shrink-0
//                       ">
//                         {conv.unread_count > 99
//                           ? '99+'
//                           : conv.unread_count}
//                       </span>
//                     )}

//                   </button>
//                 ))
//               )}

//             </div>

//           </div>

//           {/* CHAT AREA */}

//           <div className={`
//             ${showSidebar ? 'hidden' : 'flex'}
//             md:flex
//             flex-1
//             min-w-0
//             min-h-0
//             flex-col
//             bg-gray-50 dark:bg-gray-900
//           `}>

//             {selectedConversation ? (

//               <>

//                 {/* Chat Header */}

//                 <div className="
//                   shrink-0
//                   p-3 sm:p-4
//                   bg-brand-orange
//                   flex items-center gap-3
//                   shadow-sm
//                 ">

//                   <button
//                     type="button"
//                     onClick={handleBackToConversations}
//                     className="
//                       md:hidden
//                       w-10 h-10
//                       flex items-center justify-center
//                       rounded-full
//                       text-white
//                       hover:bg-orange-600
//                       active:bg-orange-700
//                     "
//                     aria-label="Back to conversations"
//                   >
//                     <ArrowLeft className="h-6 w-6" />
//                   </button>

//                   <div className="
//                     w-11 h-11
//                     rounded-full
//                     bg-white/20
//                     flex items-center justify-center
//                     text-white font-bold
//                     shrink-0
//                   ">
//                     {getInitials(selectedConversation.other_user_name)}
//                   </div>

//                   <div className="flex-1 min-w-0">

//                     <h3 className="
//                       font-bold text-white
//                       text-sm sm:text-base
//                       truncate
//                     ">
//                       {selectedConversation.other_user_name}
//                     </h3>

//                     <p className="text-xs text-orange-100">
//                       Customer
//                     </p>

//                   </div>

//                   <div className="hidden sm:flex items-center gap-2 text-orange-100 text-xs">
//                     <span className="w-2 h-2 rounded-full bg-green-300" />
//                     Conversation
//                   </div>

//                 </div>

//                 {/* Messages */}

//                 <div className="
//                   flex-1 min-h-0
//                   overflow-y-auto
//                   overscroll-contain
//                   p-3 sm:p-5
//                   space-y-3
//                   bg-gray-50 dark:bg-gray-900
//                 ">

//                   {messagesLoading ? (

//                     <div className="
//                       h-full flex flex-col
//                       justify-center items-center
//                       gap-3
//                     ">
//                       <Loader2 className="h-7 w-7 animate-spin text-brand-orange" />

//                       <p className="text-sm text-gray-500 dark:text-gray-400">
//                         Loading messages...
//                       </p>
//                     </div>

//                   ) : messages.length === 0 ? (

//                     <div className="
//                       h-full
//                       flex flex-col
//                       justify-center items-center
//                       text-center
//                       text-gray-500 dark:text-gray-400
//                       p-5
//                     ">

//                       <div className="
//                         w-20 h-20
//                         rounded-full
//                         bg-orange-100 dark:bg-gray-800
//                         flex items-center justify-center
//                         mb-4
//                       ">
//                         <MessageCircle className="h-10 w-10 text-brand-orange" />
//                       </div>

//                       <h3 className="font-semibold text-gray-700 dark:text-gray-200">
//                         Start a conversation
//                       </h3>

//                       <p className="text-sm mt-2">
//                         Send a message to {selectedConversation.other_user_name}.
//                       </p>

//                     </div>

//                   ) : (

//                     messages.map((msg, index) => {

//                       const isOwn = isOwnMessage(msg);

//                       return (
//                         <div
//                           key={msg.id || `${msg.created_at}-${index}`}
//                           className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
//                         >

//                           <div className={`
//                             max-w-[88%] sm:max-w-[75%] lg:max-w-[70%]
//                             px-3.5 py-2.5
//                             sm:px-4 sm:py-3
//                             rounded-2xl
//                             shadow-sm
//                             break-words
//                             ${
//                               isOwn
//                                 ? 'bg-brand-orange text-white rounded-br-sm'
//                                 : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-sm'
//                             }
//                           `}>

//                             <p className="
//                               text-sm sm:text-[15px]
//                               whitespace-pre-wrap
//                               break-words
//                             ">
//                               {msg.content}
//                             </p>

//                             <div className={`
//                               flex items-center justify-end
//                               gap-1 mt-1.5
//                               ${
//                                 isOwn
//                                   ? 'text-orange-100'
//                                   : 'text-gray-400'
//                               }
//                             `}>

//                               <span className="text-[10px] sm:text-xs">
//                                 {formatMessageTime(msg.created_at)}
//                               </span>

//                               {isOwn && (
//                                 msg.read_at ? (
//                                   <CheckCheck className="h-3.5 w-3.5" />
//                                 ) : (
//                                   <Check className="h-3.5 w-3.5" />
//                                 )
//                               )}

//                             </div>

//                           </div>

//                         </div>
//                       );
//                     })
//                   )}

//                   <div ref={messagesEndRef} />

//                 </div>

//                 {/* Message Composer */}

//                 <div className="
//                   shrink-0
//                   p-3 sm:p-4
//                   bg-white dark:bg-gray-800
//                   border-t border-gray-200 dark:border-gray-700
//                 ">

//                   <div className="
//                     flex items-end gap-2
//                     max-w-5xl mx-auto
//                   ">

//                     <textarea
//                       ref={messageInputRef}
//                       rows={1}
//                       value={newMessage}
//                       onChange={(e) => {
//                         setNewMessage(e.target.value);

//                         e.target.style.height = 'auto';
//                         e.target.style.height =
//                           `${Math.min(e.target.scrollHeight, 112)}px`;
//                       }}
//                       onKeyDown={handleKeyPress}
//                       placeholder="Type a message..."
//                       disabled={sending}
//                       className="
//                         flex-1
//                         min-w-0
//                         min-h-[46px]
//                         max-h-28
//                         resize-none
//                         overflow-y-auto
//                         px-4 py-3
//                         rounded-2xl
//                         text-sm
//                         bg-gray-100 dark:bg-gray-700
//                         text-gray-900 dark:text-white
//                         placeholder-gray-500
//                         outline-none
//                         border border-transparent
//                         focus:border-brand-orange
//                         focus:ring-2 focus:ring-brand-orange/20
//                         transition
//                       "
//                     />

//                     <button
//                       type="button"
//                       onClick={handleSendMessage}
//                       disabled={!newMessage.trim() || sending}
//                       className="
//                         w-12 h-12
//                         shrink-0
//                         flex items-center justify-center
//                         rounded-full
//                         bg-brand-orange
//                         hover:bg-orange-600
//                         active:scale-95
//                         transition
//                         disabled:opacity-40
//                         disabled:cursor-not-allowed
//                         shadow-sm
//                       "
//                       aria-label="Send message"
//                     >

//                       {sending ? (
//                         <Loader2 className="h-5 w-5 text-white animate-spin" />
//                       ) : (
//                         <Send className="h-5 w-5 text-white" />
//                       )}

//                     </button>

//                   </div>

//                   <p className="
//                     hidden sm:block
//                     text-[11px]
//                     text-gray-400
//                     mt-2 ml-1
//                     max-w-5xl mx-auto
//                   ">
//                     Press Enter to send · Shift + Enter for a new line
//                   </p>

//                 </div>

//               </>

//             ) : (

//               <div className="
//                 flex-1
//                 flex flex-col
//                 items-center justify-center
//                 text-center
//                 p-6
//                 bg-gray-50 dark:bg-gray-900
//               ">

//                 <div className="
//                   w-24 h-24
//                   rounded-full
//                   bg-orange-100 dark:bg-gray-800
//                   flex items-center justify-center
//                   mb-5
//                 ">
//                   <MessageCircle className="h-12 w-12 text-brand-orange" />
//                 </div>

//                 <h3 className="
//                   text-xl font-bold
//                   text-gray-800 dark:text-white
//                 ">
//                   User Messages
//                 </h3>

//                 <p className="
//                   text-sm mt-2
//                   text-gray-500 dark:text-gray-400
//                   max-w-xs
//                 ">
//                   Select a conversation from the sidebar to start replying.
//                 </p>

//               </div>

//             )}

//           </div>

//         </div>

//       </div>

//     </div>
//   );
// };

// export default AdminMessages;

import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  MessageCircle,
  Search,
  Loader2,
  Mail,
  ArrowLeft,
  Check,
  CheckCheck,
  RefreshCw,
  X,
  Bot,
  Sparkles,
  Pause,
  Play,
  ShieldCheck,
  Clock,
  BellRing,
} from 'lucide-react';

import chatService from '../../services/chat';
import api from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import toast from 'react-hot-toast';

const EMPTY_AI_STATE = {
  paused: false,
  human_takeover: false,
  needs_human: false,
  auto_resume_at: null,
};

// Server sends naive UTC timestamps (no "Z"), so add it before parsing.
const parseUtc = (value) => {
  if (!value) return null;
  const hasZone = /[zZ]|[+-]\d\d:?\d\d$/.test(value);
  const date = new Date(hasZone ? value : `${value}Z`);
  return Number.isNaN(date.getTime()) ? null : date;
};

const AdminMessages = () => {
  const { user } = useAuthStore();

  // Only admins may see or use anything related to the AI.
  // The backend also enforces this with require_admin.
  const isAdmin = ['admin', 'super_admin'].includes(
    String(user?.role || '').toLowerCase()
  );

  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSidebar, setShowSidebar] = useState(true);

  const [aiEnabled, setAiEnabled] = useState(true);
  const [aiAutoResumeMinutes, setAiAutoResumeMinutes] = useState(30);
  const [aiSettingsLoading, setAiSettingsLoading] = useState(true);
  const [aiSettingsSaving, setAiSettingsSaving] = useState(false);

  const [aiConversationState, setAiConversationState] = useState(EMPTY_AI_STATE);
  const [aiControlLoading, setAiControlLoading] = useState(false);
  const [aiControlSaving, setAiControlSaving] = useState(false);

  const [needsHumanIds, setNeedsHumanIds] = useState(new Set());
  const [tick, setTick] = useState(Date.now());

  const messagesEndRef = useRef(null);
  const messageInputRef = useRef(null);
  const selectedUserRef = useRef(null);
  const conversationsRefreshRef = useRef(false);

  useEffect(() => {
    if (!isAdmin) return;

    loadConversations();
    loadAISettings();
    loadNeedsHuman();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin]);

  useEffect(() => {
    if (!isAdmin) return;

    const customerId = selectedConversation?.other_user_id;

    if (customerId) {
      selectedUserRef.current = customerId;
      loadMessages(customerId);
      loadAIConversationControl(customerId);
    } else {
      selectedUserRef.current = null;
      setMessages([]);
      setAiConversationState(EMPTY_AI_STATE);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedConversation, isAdmin]);

  // Keep the "AI resumes in X min" label fresh.
  useEffect(() => {
    const timer = setInterval(() => setTick(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  // Automatically refresh the admin conversation list, messages and AI status.
  useEffect(() => {
    if (!isAdmin) return undefined;

    let isMounted = true;

    const refreshAdminChat = async () => {
      if (conversationsRefreshRef.current) return;

      conversationsRefreshRef.current = true;

      try {
        const latestConversations = await chatService.getConversations();

        if (!isMounted) return;

        if (Array.isArray(latestConversations)) {
          setConversations(latestConversations);
        }

        loadNeedsHuman();

        const activeUserId = selectedUserRef.current;
        if (!activeUserId) return;

        refreshAIControlQuietly(activeUserId);

        const latestMessages = await chatService.getMessages(activeUserId);

        if (!isMounted || selectedUserRef.current !== activeUserId) {
          return;
        }

        if (Array.isArray(latestMessages)) {
          setMessages(prev => {
            const unchanged =
              prev.length === latestMessages.length &&
              prev.every((msg, index) => {
                const latest = latestMessages[index];

                return (
                  String(msg.id) === String(latest?.id) &&
                  msg.content === latest?.content &&
                  msg.read_at === latest?.read_at &&
                  msg.file_url === latest?.file_url &&
                  msg.message_type === latest?.message_type
                );
              });

            return unchanged ? prev : latestMessages;
          });
        }
      } catch (error) {
        console.error('Automatic admin chat refresh failed:', error);
      } finally {
        conversationsRefreshRef.current = false;
      }
    };

    const interval = setInterval(refreshAdminChat, 4000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const normalizeAIState = (data) => ({
    paused: Boolean(data?.paused),
    human_takeover: Boolean(data?.human_takeover),
    needs_human: Boolean(data?.needs_human),
    auto_resume_at: data?.auto_resume_at || null,
  });

  const loadAISettings = async () => {
    setAiSettingsLoading(true);

    try {
      const response = await api.get('/chat/ai/admin/settings');
      setAiEnabled(Boolean(response.data?.enabled));

      if (typeof response.data?.auto_resume_minutes === 'number') {
        setAiAutoResumeMinutes(response.data.auto_resume_minutes);
      }
    } catch (error) {
      console.error('Failed to load AI settings:', error);
    } finally {
      setAiSettingsLoading(false);
    }
  };

  const loadNeedsHuman = async () => {
    try {
      const response = await api.get('/chat/ai/admin/needs-human');
      const ids = (response.data?.customers || []).map(c =>
        String(c.customer_id)
      );
      setNeedsHumanIds(new Set(ids));
    } catch (error) {
      console.error('Failed to load needs-human list:', error);
    }
  };

  const toggleGlobalAI = async () => {
    if (aiSettingsSaving) return;

    const nextValue = !aiEnabled;
    setAiSettingsSaving(true);

    try {
      const response = await api.put('/chat/ai/admin/settings', {
        enabled: nextValue,
      });

      setAiEnabled(Boolean(response.data?.enabled));

      toast.success(
        nextValue
          ? 'AI support enabled globally'
          : 'AI support disabled globally'
      );
    } catch (error) {
      console.error('Failed to update global AI settings:', error);
      toast.error('Failed to update AI settings');
    } finally {
      setAiSettingsSaving(false);
    }
  };

  const changeAutoResumeMinutes = async (minutes) => {
    if (aiSettingsSaving) return;

    setAiSettingsSaving(true);

    try {
      const response = await api.put('/chat/ai/admin/settings', {
        auto_resume_minutes: minutes,
      });

      setAiAutoResumeMinutes(response.data?.auto_resume_minutes ?? minutes);

      toast.success(
        minutes === 0
          ? 'Auto-resume turned off'
          : `AI will resume after ${minutes} min of human silence`
      );
    } catch (error) {
      console.error('Failed to update auto-resume:', error);
      toast.error('Failed to update auto-resume');
    } finally {
      setAiSettingsSaving(false);
    }
  };

  const loadAIConversationControl = async (customerId) => {
    if (!customerId) return;

    setAiControlLoading(true);

    try {
      const response = await api.get(
        `/chat/ai/admin/conversations/${customerId}/control`
      );

      if (selectedUserRef.current !== customerId) return;

      setAiConversationState(normalizeAIState(response.data));
    } catch (error) {
      console.error('Failed to load AI conversation control:', error);

      if (selectedUserRef.current === customerId) {
        setAiConversationState(EMPTY_AI_STATE);
      }
    } finally {
      if (selectedUserRef.current === customerId) {
        setAiControlLoading(false);
      }
    }
  };

  // Same as above but without the loading spinner (used by the poller).
  const refreshAIControlQuietly = async (customerId) => {
    try {
      const response = await api.get(
        `/chat/ai/admin/conversations/${customerId}/control`
      );

      if (selectedUserRef.current !== customerId) return;

      setAiConversationState(normalizeAIState(response.data));
    } catch (error) {
      // ignore, next poll will retry
    }
  };

  const updateAIConversationControl = async (updates) => {
    if (!selectedConversation?.other_user_id || aiControlSaving) {
      return;
    }

    const customerId = selectedConversation.other_user_id;
    setAiControlSaving(true);

    try {
      const response = await api.put(
        `/chat/ai/admin/conversations/${customerId}/control`,
        updates
      );

      if (selectedUserRef.current !== customerId) return;

      setAiConversationState(normalizeAIState(response.data));

      if (updates.human_takeover === true) {
        toast.success('Human takeover activated. AI paused for this user.');
      } else if (updates.paused === true) {
        toast.success('AI paused for this conversation.');
      }
    } catch (error) {
      console.error('Failed to update AI conversation control:', error);
      toast.error('Failed to update AI conversation settings');
    } finally {
      setAiControlSaving(false);
    }
  };

  const handlePauseAI = () => {
    updateAIConversationControl({
      paused: true,
      human_takeover: false,
    });
  };

  const handleResumeAI = async () => {
    if (!selectedConversation?.other_user_id || aiControlSaving) return;

    const customerId = selectedConversation.other_user_id;
    setAiControlSaving(true);

    try {
      await api.post(`/chat/ai/admin/conversations/${customerId}/resume`);

      if (selectedUserRef.current === customerId) {
        setAiConversationState(EMPTY_AI_STATE);
      }

      loadNeedsHuman();
      toast.success('AI resumed for this conversation.');
    } catch (error) {
      console.error('Failed to resume AI:', error);
      toast.error('Failed to resume AI');
    } finally {
      setAiControlSaving(false);
    }
  };

  const handleHumanTakeover = () => {
    updateAIConversationControl({
      paused: true,
      human_takeover: true,
    });
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    });
  };

  const loadConversations = async () => {
    setLoading(true);

    try {
      const data = await chatService.getConversations();
      const list = Array.isArray(data) ? data : [];

      setConversations(list);

      if (list.length > 0 && !selectedUserRef.current) {
        setSelectedConversation(prev => prev || list[0]);
        setShowSidebar(false);
      }
    } catch (error) {
      console.error('Failed to load conversations:', error);
      toast.error('Failed to load conversations');
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (userId) => {
    setMessagesLoading(true);

    try {
      const data = await chatService.getMessages(userId);

      if (selectedUserRef.current !== userId) return;

      setMessages(Array.isArray(data) ? data : []);

      await chatService.markAsRead(userId);

      if (selectedUserRef.current === userId) {
        setConversations(prev =>
          prev.map(conv =>
            String(conv.other_user_id) === String(userId)
              ? { ...conv, unread_count: 0 }
              : conv
          )
        );
      }
    } catch (error) {
      console.error('Failed to load messages:', error);
    } finally {
      if (selectedUserRef.current === userId) {
        setMessagesLoading(false);
      }
    }
  };

  const handleSelectConversation = (conversation) => {
    setSelectedConversation(conversation);
    setShowSidebar(false);
    setMessages([]);
  };

  const handleBackToConversations = () => {
    setShowSidebar(true);
  };

  const handleSendMessage = async () => {
    if (!selectedConversation || !newMessage.trim() || sending) {
      return;
    }

    const messageText = newMessage.trim();
    const recipientId = selectedConversation.other_user_id;

    setSending(true);
    setNewMessage('');

    try {
      const message = await chatService.sendMessage(
        recipientId,
        messageText,
        'text'
      );

      if (selectedUserRef.current === recipientId) {
        setMessages(prev => {
          if (
            message?.id &&
            prev.some(item => String(item.id) === String(message.id))
          ) {
            return prev;
          }

          return [...prev, message];
        });

        // A human reply pauses the AI; reload to get the auto-resume time.
        setAiConversationState(prev => ({
          ...prev,
          paused: true,
          human_takeover: true,
          needs_human: false,
        }));

        refreshAIControlQuietly(recipientId);
      }

      setConversations(prev =>
        prev.map(conv =>
          String(conv.other_user_id) === String(recipientId)
            ? {
                ...conv,
                last_message: messageText,
                last_message_time: message.created_at,
              }
            : conv
        )
      );

      loadNeedsHuman();
      setTimeout(scrollToBottom, 100);
    } catch (error) {
      console.error('Failed to send message:', error);
      toast.error('Failed to send message');
      setNewMessage(messageText);
    } finally {
      setSending(false);
      messageInputRef.current?.focus();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatMessageTime = (timestamp) => {
    if (!timestamp) return '';

    const date = new Date(timestamp);
    if (Number.isNaN(date.getTime())) return '';

    const now = new Date();

    if (now - date < 24 * 60 * 60 * 1000) {
      return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
    }

    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
    }

    return date.toLocaleDateString([], {
      day: 'numeric',
      month: 'short',
    });
  };

  const getInitials = (name) => {
    if (!name) return 'U';

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part.charAt(0).toUpperCase())
      .join('');
  };

  const filteredConversations = conversations.filter(conv =>
    conv.other_user_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isOwnMessage = (msg) =>
    String(msg.sender_id) === String(user?.id);

  const isAIHumanTakeover = aiConversationState.human_takeover;
  const isAIPaused = aiConversationState.paused;
  const customerNeedsHuman = aiConversationState.needs_human;

  const autoResumeLabel = (() => {
    const at = parseUtc(aiConversationState.auto_resume_at);
    if (!at || !isAIPaused) return null;

    const msLeft = at.getTime() - tick;
    if (msLeft <= 0) return 'AI resumes on next message';

    return `AI resumes in ${Math.ceil(msLeft / 60000)} min`;
  })();

  const aiStatusText = !aiEnabled
    ? 'AI disabled globally'
    : isAIHumanTakeover
      ? 'Human takeover'
      : isAIPaused
        ? 'AI paused'
        : 'AI active';

  const aiStatusColor = !aiEnabled
    ? 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
    : isAIHumanTakeover
      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
      : isAIPaused
        ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
        : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';

  // Non-admins never see this page or any AI controls.
  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex flex-col justify-center items-center gap-3 text-center p-6">
        <p className="text-lg font-semibold text-gray-800 dark:text-white">
          Access denied
        </p>
        <p className="text-sm text-gray-500">
          This page is only available to administrators.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col justify-center items-center gap-3">
        <Loader2 className="h-9 w-9 animate-spin text-brand-orange" />
        <p className="text-sm text-gray-500">Loading conversations...</p>
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-7xl mx-auto px-0 sm:px-4 lg:px-8 py-0 sm:py-4 lg:py-6">
        <div className="bg-white dark:bg-gray-800 sm:rounded-2xl sm:shadow-sm overflow-hidden flex h-[calc(100dvh-64px)] min-h-[450px] sm:h-[85vh] sm:min-h-[550px]">

          <div className={`
            ${showSidebar ? 'flex' : 'hidden'}
            md:flex w-full md:w-80 lg:w-96 shrink-0
            border-r border-gray-200 dark:border-gray-700
            flex-col min-h-0 bg-white dark:bg-gray-800
          `}>
            <div className="p-4 sm:p-5 bg-brand-orange shrink-0">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-white text-lg sm:text-xl">
                    User Messages
                  </h2>
                  <p className="text-xs text-orange-100 mt-1">
                    Conversations with users
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>

            <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700 shrink-0">
              <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-3 bg-gray-50 dark:bg-gray-900 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-9 h-9 shrink-0 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-brand-orange" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        AI Support
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {aiSettingsLoading
                          ? 'Checking status...'
                          : aiEnabled
                            ? 'Globally enabled'
                            : 'Globally disabled'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={toggleGlobalAI}
                    disabled={aiSettingsLoading || aiSettingsSaving}
                    className={`relative shrink-0 w-12 h-6 rounded-full transition-colors ${
                      aiEnabled ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                    } disabled:opacity-50`}
                    aria-label={aiEnabled ? 'Disable AI globally' : 'Enable AI globally'}
                    title={aiEnabled ? 'Disable AI globally' : 'Enable AI globally'}
                  >
                    <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                      aiEnabled ? 'translate-x-7' : 'translate-x-1'
                    }`} />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="ai-auto-resume"
                    className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-300"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    Auto-resume AI after
                  </label>

                  <select
                    id="ai-auto-resume"
                    value={aiAutoResumeMinutes}
                    onChange={e => changeAutoResumeMinutes(Number(e.target.value))}
                    disabled={aiSettingsLoading || aiSettingsSaving}
                    className="text-xs rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-2 py-1.5 outline-none focus:ring-2 focus:ring-brand-orange disabled:opacity-50"
                  >
                    <option value={0}>Never</option>
                    <option value={5}>5 min</option>
                    <option value={15}>15 min</option>
                    <option value={30}>30 min</option>
                    <option value={60}>1 hour</option>
                    <option value={120}>2 hours</option>
                    <option value={480}>8 hours</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-3 sm:p-4 shrink-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 text-sm border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400"
                />

                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 p-1"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
              {filteredConversations.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center p-8 min-h-[250px] text-gray-500 dark:text-gray-400">
                  <MessageCircle className="h-14 w-14 mb-3 opacity-40" />
                  <p className="font-semibold">
                    {searchTerm ? 'No users found' : 'No conversations yet'}
                  </p>
                  <p className="text-sm mt-2 max-w-xs">
                    {searchTerm
                      ? 'Try searching with another name.'
                      : 'Users will appear here when they message you.'}
                  </p>
                  <button
                    onClick={loadConversations}
                    className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-orange"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Refresh
                  </button>
                </div>
              ) : (
                filteredConversations.map(conv => {
                  const convNeedsHuman = needsHumanIds.has(
                    String(conv.other_user_id)
                  );

                  return (
                    <button
                      key={conv.id}
                      type="button"
                      onClick={() => handleSelectConversation(conv)}
                      className={`w-full p-3 sm:p-4 flex items-center gap-3 text-left border-b border-gray-100 dark:border-gray-700 transition-colors active:bg-orange-50 dark:active:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 ${
                        selectedConversation?.id === conv.id
                          ? 'bg-orange-50 dark:bg-gray-700'
                          : ''
                      }`}
                    >
                      <div className="relative shrink-0">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-brand-orange to-orange-500 flex items-center justify-center text-white font-bold text-lg">
                          {getInitials(conv.other_user_name)}
                        </div>
                        <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center gap-2">
                          <p className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white truncate">
                            {conv.other_user_name || 'Unknown user'}
                          </p>
                          {conv.last_message_time && (
                            <span className="text-[10px] sm:text-xs text-gray-400 shrink-0">
                              {formatMessageTime(conv.last_message_time)}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 truncate mt-1">
                          {conv.last_message || 'Tap to start chatting'}
                        </p>

                        {convNeedsHuman && (
                          <span className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300">
                            <BellRing className="w-3 h-3" />
                            Needs a human
                          </span>
                        )}
                      </div>

                      {conv.unread_count > 0 && (
                        <span className="min-w-5 h-5 px-1 bg-brand-orange rounded-full text-xs text-white flex items-center justify-center shrink-0">
                          {conv.unread_count > 99 ? '99+' : conv.unread_count}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className={`
            ${showSidebar ? 'hidden' : 'flex'}
            md:flex flex-1 min-w-0 min-h-0 flex-col
            bg-gray-50 dark:bg-gray-900
          `}>
            {selectedConversation ? (
              <>
                <div className="shrink-0 p-3 sm:p-4 bg-brand-orange flex items-center gap-3 shadow-sm">
                  <button
                    type="button"
                    onClick={handleBackToConversations}
                    className="md:hidden w-10 h-10 flex items-center justify-center rounded-full text-white hover:bg-orange-600 active:bg-orange-700"
                    aria-label="Back to conversations"
                  >
                    <ArrowLeft className="h-6 w-6" />
                  </button>

                  <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center text-white font-bold shrink-0">
                    {getInitials(selectedConversation.other_user_name)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white text-sm sm:text-base truncate">
                      {selectedConversation.other_user_name}
                    </h3>
                    <p className="text-xs text-orange-100">Customer</p>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 text-orange-100 text-xs">
                    <span className="w-2 h-2 rounded-full bg-green-300" />
                    Conversation
                  </div>
                </div>

                <div className="shrink-0 px-3 py-3 sm:px-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold text-gray-700 dark:text-gray-200">
                        <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
                        AI Support
                      </span>

                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${aiStatusColor}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          !aiEnabled
                            ? 'bg-gray-400'
                            : isAIHumanTakeover
                              ? 'bg-blue-500'
                              : isAIPaused
                                ? 'bg-amber-500'
                                : 'bg-green-500'
                        }`} />
                        {aiControlLoading ? 'Checking...' : aiStatusText}
                      </span>

                      {aiEnabled && autoResumeLabel && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                          <Clock className="w-3 h-3" />
                          {autoResumeLabel}
                        </span>
                      )}

                      {customerNeedsHuman && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300">
                          <BellRing className="w-3 h-3" />
                          Customer asked for a human
                        </span>
                      )}
                    </div>

                    {!aiSettingsLoading && aiEnabled && (
                      <div className="flex items-center flex-wrap gap-2">
                        {!isAIPaused && !isAIHumanTakeover ? (
                          <button
                            type="button"
                            onClick={handlePauseAI}
                            disabled={aiControlLoading || aiControlSaving}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-amber-200 text-amber-700 bg-amber-50 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-300 disabled:opacity-50"
                          >
                            {aiControlSaving
                              ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              : <Pause className="w-3.5 h-3.5" />}
                            Pause AI
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={handleResumeAI}
                            disabled={aiControlLoading || aiControlSaving}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-green-200 text-green-700 bg-green-50 hover:bg-green-100 dark:border-green-800 dark:bg-green-900/20 dark:text-green-300 disabled:opacity-50"
                          >
                            {aiControlSaving
                              ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              : <Play className="w-3.5 h-3.5" />}
                            Resume AI now
                          </button>
                        )}

                        {!isAIHumanTakeover && (
                          <button
                            type="button"
                            onClick={handleHumanTakeover}
                            disabled={aiControlLoading || aiControlSaving}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-300 disabled:opacity-50"
                          >
                            {aiControlSaving
                              ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              : <ShieldCheck className="w-3.5 h-3.5" />}
                            Take Over
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {!aiEnabled && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                      AI is disabled globally. Enable it from the conversations sidebar.
                    </p>
                  )}

                  {isAIHumanTakeover && aiEnabled && (
                    <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">
                      {autoResumeLabel
                        ? 'Human takeover is active. The AI will take over again automatically if you stay silent, or you can resume it now.'
                        : 'Human takeover is active. AI will not respond until you resume it.'}
                    </p>
                  )}

                  {isAIPaused && !isAIHumanTakeover && aiEnabled && (
                    <p className="text-xs text-amber-600 dark:text-amber-400 mt-2">
                      AI is paused for this customer. Resume it when ready.
                    </p>
                  )}
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3 sm:p-5 space-y-3 bg-gray-50 dark:bg-gray-900">
                  {messagesLoading ? (
                    <div className="h-full flex flex-col justify-center items-center gap-3">
                      <Loader2 className="h-7 w-7 animate-spin text-brand-orange" />
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Loading messages...
                      </p>
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="h-full flex flex-col justify-center items-center text-center text-gray-500 dark:text-gray-400 p-5">
                      <div className="w-20 h-20 rounded-full bg-orange-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                        <MessageCircle className="h-10 w-10 text-brand-orange" />
                      </div>
                      <h3 className="font-semibold text-gray-700 dark:text-gray-200">
                        Start a conversation
                      </h3>
                      <p className="text-sm mt-2">
                        Send a message to {selectedConversation.other_user_name}.
                      </p>
                    </div>
                  ) : (
                    messages.map((msg, index) => {
                      const isOwn = isOwnMessage(msg);

                      return (
                        <div
                          key={msg.id || `${msg.created_at}-${index}`}
                          className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-[88%] sm:max-w-[75%] lg:max-w-[70%] px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl shadow-sm break-words ${
                            isOwn
                              ? 'bg-brand-orange text-white rounded-br-sm'
                              : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-sm'
                          }`}>
                            <p className="text-sm sm:text-[15px] whitespace-pre-wrap break-words">
                              {msg.content}
                            </p>

                            <div className={`flex items-center justify-end gap-1 mt-1.5 ${
                              isOwn ? 'text-orange-100' : 'text-gray-400'
                            }`}>
                              <span className="text-[10px] sm:text-xs">
                                {formatMessageTime(msg.created_at)}
                              </span>
                              {isOwn && (
                                msg.read_at
                                  ? <CheckCheck className="h-3.5 w-3.5" />
                                  : <Check className="h-3.5 w-3.5" />
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}

                  <div ref={messagesEndRef} />
                </div>

                <div className="shrink-0 p-3 sm:p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-end gap-2 max-w-5xl mx-auto">
                    <textarea
                      ref={messageInputRef}
                      rows={1}
                      value={newMessage}
                      onChange={e => {
                        setNewMessage(e.target.value);
                        e.target.style.height = 'auto';
                        e.target.style.height = `${Math.min(e.target.scrollHeight, 112)}px`;
                      }}
                      onKeyDown={handleKeyPress}
                      placeholder="Type a message..."
                      disabled={sending}
                      className="flex-1 min-w-0 min-h-[46px] max-h-28 resize-none overflow-y-auto px-4 py-3 rounded-2xl text-sm bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 outline-none border border-transparent focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition"
                    />

                    <button
                      type="button"
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim() || sending}
                      className="w-12 h-12 shrink-0 flex items-center justify-center rounded-full bg-brand-orange hover:bg-orange-600 active:scale-95 transition disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                      aria-label="Send message"
                    >
                      {sending
                        ? <Loader2 className="h-5 w-5 text-white animate-spin" />
                        : <Send className="h-5 w-5 text-white" />}
                    </button>
                  </div>

                  <p className="hidden sm:block text-[11px] text-gray-400 mt-2 ml-1 max-w-5xl mx-auto">
                    Press Enter to send · Shift + Enter for a new line
                  </p>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-gray-50 dark:bg-gray-900">
                <div className="w-24 h-24 rounded-full bg-orange-100 dark:bg-gray-800 flex items-center justify-center mb-5">
                  <MessageCircle className="h-12 w-12 text-brand-orange" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                  User Messages
                </h3>
                <p className="text-sm mt-2 text-gray-500 dark:text-gray-400 max-w-xs">
                  Select a conversation from the sidebar to start replying.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminMessages;