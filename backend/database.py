
# Fake venue database — replace with Supabase queries later
FAKE_VENUES = [
    {
        "id": 1,
        "name": "Leichhardt Oval Tennis Courts",
        "suburb": "Leichhardt",
        "city": "Sydney",
        "state": "NSW",
        "address": "Allen St, Leichhardt NSW 2040",
        "sports": ["Tennis"],
        "price_per_hour": 25,
        "available_slots": ["Mon-Fri 6am-10pm", "Sat-Sun 7am-8pm"],
        "surface": "Hard court",
        "indoor": False,
        "contact": "02 9560 1234",
        "bookable": True,
        "rating": 4.5
    },
    {
        "id": 2,
        "name": "Rozelle Community Sports Centre",
        "suburb": "Rozelle",
        "city": "Sydney",
        "state": "NSW",
        "address": "Victoria Rd, Rozelle NSW 2039",
        "sports": ["Basketball", "Netball", "Volleyball"],
        "price_per_hour": 45,
        "available_slots": ["Mon-Sun 7am-10pm"],
        "surface": "Wooden court",
        "indoor": True,
        "contact": "02 9555 6789",
        "bookable": True,
        "rating": 4.8
    },
    {
        "id": 3,
        "name": "Lilyfield Primary School Oval",
        "suburb": "Lilyfield",
        "city": "Sydney",
        "state": "NSW",
        "address": "Balmain Rd, Lilyfield NSW 2040",
        "sports": ["Soccer", "Cricket", "AFL", "Athletics"],
        "price_per_hour": 30,
        "available_slots": ["Sat-Sun 8am-6pm", "Weekdays after 4pm"],
        "surface": "Natural grass",
        "indoor": False,
        "contact": "02 9560 9999",
        "bookable": True,
        "rating": 4.2
    },
    {
        "id": 4,
        "name": "Inner West Aquatic Centre",
        "suburb": "Petersham",
        "city": "Sydney",
        "state": "NSW",
        "address": "Petersham Park, Petersham NSW 2049",
        "sports": ["Swimming"],
        "price_per_hour": 15,
        "available_slots": ["Mon-Sun 5:30am-9pm"],
        "surface": "Olympic pool",
        "indoor": True,
        "contact": "02 9564 2000",
        "bookable": True,
        "rating": 4.6
    },
    {
        "id": 5,
        "name": "Tempe Reserve Cricket Ground",
        "suburb": "Tempe",
        "city": "Sydney",
        "state": "NSW",
        "address": "Tempe Reserve, Tempe NSW 2044",
        "sports": ["Cricket", "Soccer"],
        "price_per_hour": 35,
        "available_slots": ["Sat-Sun 7am-7pm"],
        "surface": "Natural grass with pitch",
        "indoor": False,
        "contact": "02 9559 3333",
        "bookable": False,
        "rating": 4.0
    },
    {
        "id": 6,
        "name": "Newtown Netball Courts",
        "suburb": "Newtown",
        "city": "Sydney",
        "state": "NSW",
        "address": "King St, Newtown NSW 2042",
        "sports": ["Netball", "Basketball"],
        "price_per_hour": 20,
        "available_slots": ["Mon-Sun 6am-9pm"],
        "surface": "Asphalt",
        "indoor": False,
        "contact": "02 9519 4444",
        "bookable": True,
        "rating": 3.9
    },
    {
        "id": 7,
        "name": "Brisbane Grammar School Courts",
        "suburb": "Spring Hill",
        "city": "Brisbane",
        "state": "QLD",
        "address": "Gregory Tce, Spring Hill QLD 4000",
        "sports": ["Tennis", "Basketball", "Cricket"],
        "price_per_hour": 40,
        "available_slots": ["Weekends 8am-5pm"],
        "surface": "Hard court",
        "indoor": False,
        "contact": "07 3831 5555",
        "bookable": False,
        "rating": 4.3
    },
    {
        "id": 8,
        "name": "Parramatta Indoor Sports Centre",
        "suburb": "Parramatta",
        "city": "Sydney",
        "state": "NSW",
        "address": "O'Connell St, Parramatta NSW 2150",
        "sports": ["Basketball", "Volleyball", "Badminton", "Table Tennis"],
        "price_per_hour": 55,
        "available_slots": ["Mon-Sun 6am-11pm"],
        "surface": "Sprung timber floor",
        "indoor": True,
        "contact": "02 9891 7777",
        "bookable": True,
        "rating": 4.7
    }
]


def get_all_venues():
    """Return all venues — swap with Supabase query later"""
    return FAKE_VENUES


def get_venue_by_id(venue_id: int):
    """Return a single venue by ID"""
    return next((v for v in FAKE_VENUES if v["id"] == venue_id), None)


def search_venues_db(sport="", suburb="", city="", indoor=None):
    """Filter venues by criteria"""
    results = FAKE_VENUES.copy()

    if sport:
        results = [v for v in results if any(sport.lower() in s.lower() for s in v["sports"])]
    if suburb:
        results = [v for v in results if suburb.lower() in v["suburb"].lower()]
    if city:
        results = [v for v in results if city.lower() in v["city"].lower()]
    if indoor is not None:
        results = [v for v in results if v["indoor"] == indoor]

    return results