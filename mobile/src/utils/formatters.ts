export const formatters = {
  // Date and time formatting
  formatMessageTime: (date: string | Date): string => {
    const messageDate = new Date(date);
    const now = new Date();
    const diffMs = now.getTime() - messageDate.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) {
      return 'Just now';
    } else if (diffMins < 60) {
      return `${diffMins}m ago`;
    } else if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays}d ago`;
    } else {
      return messageDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
    }
  },

  formatChatTime: (date: string | Date): string => {
    const chatDate = new Date(date);
    const now = new Date();
    const isToday =
      chatDate.toDateString() === now.toDateString();
    const isYesterday =
      chatDate.toDateString() ===
      new Date(now.getTime() - 86400000).toDateString();

    if (isToday) {
      return chatDate.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
    } else if (isYesterday) {
      return 'Yesterday';
    } else {
      return chatDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
    }
  },

  formatFullDateTime: (date: string | Date): string => {
    const d = new Date(date);
    return d.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  },

  // Number formatting
  formatCount: (count: number): string => {
    if (count < 1000) {
      return count.toString();
    } else if (count < 1000000) {
      return `${(count / 1000).toFixed(1)}K`;
    } else {
      return `${(count / 1000000).toFixed(1)}M`;
    }
  },

  formatFileSize: (bytes: number): string => {
    if (bytes < 1024) {
      return `${bytes} B`;
    } else if (bytes < 1048576) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    } else if (bytes < 1073741824) {
      return `${(bytes / 1048576).toFixed(1)} MB`;
    } else {
      return `${(bytes / 1073741824).toFixed(1)} GB`;
    }
  },

  // String formatting
  truncateText: (text: string, maxLength: number): string => {
    if (text.length <= maxLength) {
      return text;
    }
    return text.slice(0, maxLength - 3) + '...';
  },

  capitalizeFirst: (text: string): string => {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  },

  formatPhone: (phone: string): string => {
    // Format: (123) 456-7890
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phone;
  },

  // Chat specific
  formatTypingText: (usernames: string[]): string => {
    if (usernames.length === 0) {
      return '';
    } else if (usernames.length === 1) {
      return `${usernames[0]} is typing...`;
    } else if (usernames.length === 2) {
      return `${usernames[0]} and ${usernames[1]} are typing...`;
    } else {
      return `${usernames[0]} and ${usernames.length - 1} others are typing...`;
    }
  },

  formatParticipantCount: (count: number): string => {
    return `${count} ${count === 1 ? 'participant' : 'participants'}`;
  },

  // URL and link formatting
  extractUrls: (text: string): string[] => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.match(urlRegex) || [];
  },

  isValidUrl: (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },
};

export default formatters;
