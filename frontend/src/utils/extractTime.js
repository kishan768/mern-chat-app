export function formatTime(dateString) {
  const date = new Date(dateString).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return date;
}
