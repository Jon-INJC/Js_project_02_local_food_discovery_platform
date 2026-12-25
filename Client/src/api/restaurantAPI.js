async function handleResponse(response, errorMessage) {
  if (!response.ok) {
    throw new Error(errorMessage || "API request failed");
  }
  return response.json();
}

export async function getCuratedCollections() {
  const response = await fetch("/api/curatedCollections");

  if (!response.ok) {
    throw new Error("Failed to fetch curated collections");
  }

  return response.json();
}

export async function getFeaturedRestaurants() {
  const response = await fetch("/api/restaurants/featured");

  if (!response.ok) {
    throw new Error("Failed to fetch featured restaurants");
  }

  return response.json();
}

export async function getRestaurant(id) {
  const response = await fetch(`/api/restaurants/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch restaurant");
  }

  return response.json();
}

export async function getRestaurantByName(name) {
  const response = await fetch(
    `http://localhost:3000/restaurants?name=${name}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch restaurant");
  }

  return response.json();
}

export async function setRestaurant(payload) {
  const isFormData = payload instanceof FormData;
  console.log(payload);

  const response = await fetch(`/api/restaurants`, {
    method: "POST",
    headers: isFormData
      ? undefined
      : {
          "Content-Type": "application/json",
        },
    body: isFormData ? payload : JSON.stringify(payload),
  });
  return response.json();
}

export async function getRestaurantSaves(id) {
  const response = await fetch(
    `http://localhost:3000/restaurantSaves?restaurantId=${id}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch restaurant");
  }

  return response.json();
}

export async function getRestaurantByOwnerId(id) {
  const response = await fetch(`/api/restaurants/owner/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch restaurant");
  }

  return response.json();
}

export async function getSavedRestaurantByUserId(id) {
  const response = await fetch(`/api/restaurantSaves/user/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch restaurant");
  }

  return response.json();
}

export async function searchRestaurants({ query = "", category = "" } = {}) {
  const params = new URLSearchParams();

  if (query.trim()) {
    params.set("q", query.trim());
  }

  if (category.trim()) {
    params.set("category", category.trim());
  }

  const queryString = params.toString();
  const url = queryString
    ? `/api/searchRestaurent?${queryString}`
    : "/api/searchRestaurent";

  const response = await fetch(url);
  return handleResponse(response, "Failed to search restaurants");
}
