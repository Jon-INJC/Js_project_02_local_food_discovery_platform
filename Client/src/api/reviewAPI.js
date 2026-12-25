export async function getReviewsByRestaurantId(id) {
  const response = await fetch(
    `/api/reviews/restaurant/${id}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch reviews");
  }

  return response.json();
}

export async function getReviewsByUserId(id) {
  const response = await fetch(
    `/api/reviews/user/${id}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch reviews");
  }

  return response.json();
}
