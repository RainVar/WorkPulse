export const formatTime = (date: Date) =>
  date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

export const formatToday = (date = new Date()) =>
  date.toLocaleDateString([], {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

export const formatHours = (hours: number) => {
  const wholeHours = Math.floor(hours)
  const minutes = Math.round((hours - wholeHours) * 60)

  return `${wholeHours}h ${minutes}m`
}
