export async function getRecentMenuItems() {
  const response = await fetch(
    "/api/analyticsEvents/recent-menu-items"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch recent menu items");
  }

  return response.json();
}

export async function getAnalyticsEventsByRestaurantId(id) {
  const response = await fetch(
    `/api/analyticsEvents/restaurant/${id}`
  );

  if (!response.ok) {
    throw new Error("Failed to analyticsEvents");
  }

  return response.json();
}