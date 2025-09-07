
const API_URL = "https://dev-api.dru-app.org/offers";
const API_KEY = "6869000b2c3742489c0a9fff1e0ec951";

export async function fetchOffers() {
  try {
    const response = await fetch(API_URL, {
      method: "GET",
      headers: {
        "x-access-key": API_KEY,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error("Error fetching offers:", error);
    return [];
  }
}
