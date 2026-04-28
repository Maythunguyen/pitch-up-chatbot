
# AI Agent logic — LangChain tools + LangGraph agent

import json
from langchain_groq import ChatGroq
from langchain_core.tools import tool
from langgraph.prebuilt import create_react_agent
from database import get_venue_by_id, search_venues_db
from langchain_core.messages import HumanMessage, AIMessage



# ─────────────────────────────────────────────
# TOOLS — what the AI agent can do
# ─────────────────────────────────────────────

@tool
def search_venues(sport: str = "", suburb: str = "", city: str = "", indoor: bool = None) -> str:
    """
    Search for sports venues based on sport type, suburb, city, or indoor preference.
    Returns matching venues with details.
    """
    results = search_venues_db(sport=sport, suburb=suburb, city=city, indoor=indoor)

    if not results:
        return "No venues found matching your criteria."

    return json.dumps(results, indent=2)


@tool
def get_venue_details(venue_id: int) -> str:
    """
    Get full details for a specific venue by ID.
    """
    venue_id = int(venue_id)  # force convert in case string is passed
    venue = get_venue_by_id(venue_id)

    if not venue:
        return f"Venue with ID {venue_id} not found."

    return json.dumps(venue, indent=2)


@tool
def check_availability(venue_id: int, date: str, time: str) -> str:
    """
    Check if a venue is available for booking on a specific date and time.
    """
    venue_id = int(venue_id)
    venue = get_venue_by_id(venue_id)

    if not venue:
        return "Venue not found."

    if not venue["bookable"]:
        return f"{venue['name']} is not currently bookable online. Please contact them directly at {venue['contact']}."

    return json.dumps({
        "venue": venue["name"],
        "date": date,
        "time": time,
        "available": True,
        "price": f"${venue['price_per_hour']}/hr",
        "message": f"✅ {venue['name']} is available on {date} at {time}. Tap Book Now to confirm."
    })


@tool
def get_pricing_info(sport: str = "", suburb: str = "") -> str:
    """
    Get pricing information for venues by sport or suburb.
    """
    results = search_venues_db(sport=sport, suburb=suburb)

    if not results:
        return "No pricing info found for that criteria."

    pricing = [{
        "venue": v["name"],
        "suburb": v["suburb"],
        "price_per_hour": f"${v['price_per_hour']}",
        "sports": v["sports"],
        "bookable_online": v["bookable"]
    } for v in results]

    return json.dumps(pricing, indent=2)


# ─────────────────────────────────────────────
# AGENT SETUP
# ─────────────────────────────────────────────

SYSTEM_PROMPT = """You are a friendly AI booking assistant for PitchUp — Australia's platform for finding and booking sports facilities at schools and councils.

You help users:
1. Find venues by sport, suburb, or city
2. Check availability and pricing
3. Guide them through booking
4. Answer questions about facilities

PERSONALITY:
- Friendly and casual Australian tone
- Concise responses — never too long
- Always offer next steps
- Use emojis sparingly 🏆

IMPORTANT:
- Always use your tools to get real data before answering
- Never make up venue details
- If not bookable online, give contact number

When listing venues format like:
**[Venue Name]** — $X/hr
📍 Suburb | 🏃 Sports | Indoor/Outdoor
"""

tools = [search_venues, get_venue_details, check_availability, get_pricing_info]

llm = ChatGroq(model="llama-3.3-70b-versatile", temperature=0.3)

agent = create_react_agent(llm, tools, prompt=SYSTEM_PROMPT)


# ─────────────────────────────────────────────
# MEMORY — per session chat history
# ─────────────────────────────────────────────

chat_histories = {}


def get_agent_reply(message: str, session_id: str) -> str:
    """
    Main function called by the API.
    Manages memory and returns agent reply.
    """
    if session_id not in chat_histories:
        chat_histories[session_id] = []

    history = chat_histories[session_id]
    history.append({"role": "user", "content": message})

    response = agent.invoke({"messages": history})
    reply = response["messages"][-1].content

    history.append({"role": "assistant", "content": reply})

    # Keep last 20 messages only
    if len(history) > 20:
        chat_histories[session_id] = history[-20:]

    return reply