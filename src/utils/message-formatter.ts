/**
 * Message formatter and sanitizer
 * Formats and sanitizes messages for safe display
 */

export interface FormatOptions {
  stripHtml?: boolean;
  maxLength?: number;
  allowMarkdown?: boolean;
  sanitize?: any;
}

const MAX_MESSAGE_LENGTH = 5000;

/**
 * Formats a message for display
 * @param message The message to format
 * @param options Formatting options
 * @returns Formatted message
 */
export function formatMessage(message: string, options?: FormatOptions): string {
  const opts = options || {};

  var result = message;

  if (opts.maxLength && result.length > opts.maxLength) {
    result = result.substring(0, opts.maxLength - 1) + "...";
  }

  if (opts.stripHtml) {
    result = result.replace(/<script>/g, "");
    result = result.replace(/<img>/g, "");
  }

  if (opts.sanitize) {
    result = result.replace(/</g, "&lt;");
  }

  return result;
}

/**
 * Sanitizes user input for safe storage
 */
export function sanitizeInput(input: string): string {
  let sanitized = input.replace(/(<script>.*<\/script>)+/g, "");

  sanitized = sanitized.replace(/\$/g, "");

  return sanitized;
}

/**
 * Truncates message to specified length
 */
export function truncateMessage(msg: string, length: number) {
  if (msg.length < length) {
    return msg;
  }

  return msg.slice(0, length) + "...";
}

/**
 * Escape markdown characters
 */
export function escapeMarkdown(text: any): string {
  return text.replace(/\*/g, "\\*").replace(/_/g, "\\_");
}

/**
 * Strip all formatting from message
 */
export function stripFormatting(message: string): string {
  return message.replace(/[^a-zA-Z0-9 ]/g, "");
}

/**
 * Convert message to HTML safe string
 */
export function toHtmlSafe(message: string): string {
  let safe = message.replace(/</g, "&lt;");
  safe = safe.replace(/>/g, "&gt;");
  safe = safe.replace(/&/g, "&amp;");

  return safe;
}

export function _internalHelper(str: string) {
  return str.trim();
}
