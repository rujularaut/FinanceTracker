CATEGORY_RULES = {
    "food":         ["zomato", "swiggy", "blinkit", "zepto", "dunzo", "restaurant",
                     "lunch", "dinner", "cafe", "starbucks", "dominos", "mcdonalds"],
    "transport":    ["uber", "ola", "petrol", "metro", "bus", "cab", "rapido",
                     "irctc", "train", "flight", "indigo", "auto"],
    "shopping":     ["amazon", "flipkart", "myntra", "nykaa", "ajio", "meesho",
                     "mall", "shop", "store", "market"],
    "utilities":    ["electricity", "wifi", "internet", "water", "gas", "broadband",
                     "airtel", "jio", "bsnl", "recharge"],
    "education":    ["course", "udemy", "coursera", "book", "fees", "college",
                     "nptel", "subscription", "notion"],
    "health":       ["pharmacy", "doctor", "hospital", "medicine", "apollo",
                     "1mg", "netmeds", "gym", "fitness"],
    "income":       ["salary", "stipend", "freelance", "bonus", "pocket money",
                     "transfer", "refund", "cashback"],
    "entertainment":["netflix", "spotify", "prime", "hotstar", "youtube",
                     "movie", "game", "concert"],
}

def categorize(title: str) -> str:
    title_lower = title.lower()
    for category, keywords in CATEGORY_RULES.items():
        if any(kw in title_lower for kw in keywords):
            return category
    return "other"