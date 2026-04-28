export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

export const SESSION_ID = "demo-" + Math.random().toString(36).slice(2, 9)

export const QUICK_REPLIES = [
  "Tennis courts near Lilyfield",
  "Indoor basketball in Sydney",
  "Cheapest venues this weekend",
  "Cricket oval in Parramatta",
]

export const INITIAL_MESSAGE = {
  role: "bot",
  text: "G'day! I'm the PitchUp AI assistant.\n\nLooking to book a sports facility? Tell me what sport, where, and when — I'll find the best options for you!"
}