export function formatRelativeTime(dateStr: string, timeStr?: string): string {
  try {
    const now = new Date();
    const currentYear = now.getFullYear();

    // Parse date like "Sep 20, 2026" and optional time like "10:30 AM"
    const datePart = dateStr.split('·')[0].trim();
    const timePart = timeStr || dateStr.split('·')[1]?.trim();

    let parsed: Date | null = null;

    // Try parsing "Sep 20, 2026" format
    const match = datePart.match(/^(\w+)\s+(\d+),?\s*(\d{4})?$/);
    if (match) {
      const monthStr = match[1];
      const day = parseInt(match[2], 10);
      const year = match[3] ? parseInt(match[3], 10) : currentYear;
      const monthMap: Record<string, number> = {
        Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
        Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
      };
      const month = monthMap[monthStr];
      if (month !== undefined) {
        let hours = 0;
        let minutes = 0;
        if (timePart) {
          const timeMatch = timePart.match(/(\d+):(\d+)\s*(AM|PM)?/i);
          if (timeMatch) {
            hours = parseInt(timeMatch[1], 10);
            minutes = parseInt(timeMatch[2], 10);
            const ampm = timeMatch[3]?.toUpperCase();
            if (ampm === 'PM' && hours < 12) hours += 12;
            if (ampm === 'AM' && hours === 12) hours = 0;
          }
        }
        parsed = new Date(year, month, day, hours, minutes);
      }
    }

    if (!parsed || isNaN(parsed.getTime())) return dateStr;

    const diffMs = now.getTime() - parsed.getTime();
    const diffMin = Math.floor(diffMs / 60000);
    const diffHr = Math.floor(diffMs / 3600000);
    const diffDay = Math.floor(diffMs / 86400000);

    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
    if (diffHr < 24) return `${diffHr} hour${diffHr > 1 ? 's' : ''} ago`;
    if (diffDay === 1) return 'Yesterday';
    if (diffDay < 7) return `${diffDay} days ago`;
    if (diffDay < 14) return '1 week ago';
    if (diffDay < 30) return `${Math.floor(diffDay / 7)} weeks ago`;
    return datePart;
  } catch {
    return dateStr;
  }
}
