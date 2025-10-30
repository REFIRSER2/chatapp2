export enum ReportType {
  USER = 'user',
  EMOTICON = 'emoticon',
  MESSAGE = 'message',
  CHAT_ROOM = 'chat_room',
}

export enum ReportStatus {
  PENDING = 'pending',
  REVIEWING = 'reviewing',
  RESOLVED = 'resolved',
  REJECTED = 'rejected',
}

export enum ReportReason {
  SPAM = 'spam',
  HARASSMENT = 'harassment',
  INAPPROPRIATE_CONTENT = 'inappropriate_content',
  HATE_SPEECH = 'hate_speech',
  VIOLENCE = 'violence',
  COPYRIGHT = 'copyright',
  OTHER = 'other',
}
