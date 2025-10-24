export const formatTime = (time:string) => {
const date = new Date(`1970-01-01T${time}`);
const formatted = date.toLocaleTimeString([], {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
});
return formatted;

}