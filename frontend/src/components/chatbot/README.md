# PitchUp AI Chatbot — Demo

AI-powered sports booking assistant built with React + Python + LangChain + Groq.

---

## Requirements

- Python 3.10+
- Node.js 18+
- A free [Groq API key](https://console.groq.com)

---

## Backend

```bash
cd backend

# Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate        # Mac/Linux
# venv\Scripts\activate         # Windows

# Install dependencies
pip install fastapi uvicorn langchain langchain-groq langchain-core langgraph pydantic python-dotenv

# Add your API key
echo "GROQ_API_KEY=your_key_here" > .env

# Start server
python3 -m uvicorn main:app --reload --port 8000
```

✅ Backend running at `http://localhost:8000`

---

## Frontend

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Add backend URL
echo "VITE_BACKEND_URL=http://localhost:8000" > .env

# Start app
npm run dev
```

✅ Frontend running at `http://localhost:5173`

---

## Try It

Open `http://localhost:5173` and click the orange chat bubble.

```
"Find me a tennis court near Lilyfield"
"Any indoor basketball in Sydney?"
"How much does a cricket oval cost?"
```
