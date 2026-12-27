  
  
  
  
      
      
  
      
        
      
  
  
    
  
    
  
  
  
  
  
  
  
  
  
  
    
  
    

import api from './api';

const chatService = {
  async getConversations() {
    try {
      const response = await api.get('/chat/conversations');
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Failed to get conversations:', error);
      throw error;
    }
  },

  async getMessages(userId) {
    try {
      const response = await api.get(`/chat/messages/${userId}`);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Failed to get messages:', error);
      throw error;
    }
  },

  async sendMessage(receiverId, content, type = 'text') {
    try {
      const response = await api.post('/chat/send', {
        receiver_id: receiverId,
        content,
        message_type: type,
      });
      return response.data;
    } catch (error) {
      console.error('Failed to send message:', error);
      throw error;
    }
  },

  async markAsRead(senderId) {
    try {
      const response = await api.put(`/chat/mark-read/${senderId}`);
      return response.data;
    } catch (error) {
      console.error('Failed to mark as read:', error);
      return { success: false };
    }
  },

  async createConversation(otherUserId) {
    try {
      const response = await api.post('/chat/conversations', {
        other_user_id: otherUserId,
      });
      return response.data;
    } catch (error) {
      console.error('Failed to create conversation:', error);

      if (error.response?.status === 405) {
        const conversations = await this.getConversations();
        const existing = conversations.find(conv =>
          conv.other_user?.id === otherUserId ||
          conv.other_user_id === otherUserId ||
          conv.user_id === otherUserId ||
          conv.participant_id === otherUserId
        );

        if (existing) return existing;
      }

      throw error;
    }
  },

  async startConversation(otherUserId) {
    try {
      return await this.createConversation(otherUserId);
    } catch (error) {
      console.error('Create conversation failed:', error);

      const conversations = await this.getConversations();
      const existing = conversations.find(conv => {
        const participantId =
          conv.other_user?.id ||
          conv.other_user_id ||
          conv.user_id ||
          conv.participant_id ||
          conv.receiver_id;

        return String(participantId) === String(otherUserId);
      });

      if (existing) return existing;

      throw error;
    }
  },

  async sendFileMessage(file, receiverId, conversationId = null) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('receiver_id', receiverId);

    if (conversationId) {
      formData.append('conversation_id', conversationId);
    }

    try {
      const response = await api.post('/chat/upload-file', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      console.error('Failed to send file:', error);
      throw error;
    }
  },

  async sendVoiceNote(audioBlob, receiverId, duration, conversationId = null) {
    const formData = new FormData();
    formData.append('audio', audioBlob, 'voice-note.webm');
    formData.append('receiver_id', receiverId);
    formData.append('duration', duration);

    if (conversationId) {
      formData.append('conversation_id', conversationId);
    }

    try {
      const response = await api.post('/chat/send-voice', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      console.error('Failed to send voice:', error);
      throw error;
    }
  },

  async uploadFile(file) {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await api.post('/chat/upload-file', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      console.error('Failed to upload file:', error);
      throw error;
    }
  },

  async deleteConversation(conversationId) {
    try {
      const response = await api.delete(`/chat/conversations/${conversationId}`);
      return response.data;
    } catch (error) {
      console.error('Failed to delete conversation:', error);
      throw error;
    }
  },

  async clearConversationMessages(conversationId) {
    try {
      const response = await api.delete(
        `/chat/conversations/${conversationId}/messages`
      );
      return response.data;
    } catch (error) {
      console.error('Failed to clear messages:', error);
      throw error;
    }
  },

  async deleteMessage(messageId) {
    try {
      const response = await api.delete(`/chat/messages/${messageId}`);
      return response.data;
    } catch (error) {
      console.error('Failed to delete message:', error);
      throw error;
    }
  },

  async getUnreadCount() {
    try {
      const response = await api.get('/chat/unread-count');
      return response.data;
    } catch (error) {
      console.error('Failed to get unread count:', error);
      throw error;
    }
  },

  async checkChatAvailability() {
    try {
      const response = await api.get('/chat/health');
      return { available: true, data: response.data };
    } catch (error) {
      console.warn('Chat endpoints not available:', error.message);
      return { available: false, error: error.message };
    }
  },

};

export default chatService;
