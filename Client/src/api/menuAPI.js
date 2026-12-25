export async function getMenuItems(id) {
  const response = await fetch(`/api/menu-items/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch menu items");
  }

  return response.json();
}

export async function getMenuItemsByName(name) {
  const response = await fetch(
    `http://localhost:3000/menuItems?name=${encodeURIComponent(name)}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch menu items");
  }

  return response.json();
}

export async function setMenuItem(payload) {
  const isFormData = payload instanceof FormData;
  console.log(payload);
  const response = await fetch(`/api/menu-items`, {
    method: "POST",
    headers: isFormData
      ? undefined
      : {
          "Content-Type": "application/json",
        },
    body: isFormData ? payload : JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Failed to add menu item");
  }
  return response.json();
}

export async function getRestaurantMenuItems(id) {
  const response = await fetch(`/api/menu-items/restaurant/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch menu items");
  }

  return response.json();
}

export async function getMenuItemLikesByUserId(id) {
  const response = await fetch(
    `/api/menu-item-likes/user/${id}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch menu items");
  }

  return response.json();
}

export async function getRestaurantMenuCatagory(id) {
  const response = await fetch(`/api/menuCategories/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch menu catagories");
  }

  return response.json();
}

export async function getMenuCatagories() {
  const response = await fetch(`/api/menuCategories`);

  if (!response.ok) {
    throw new Error("Failed to fetch menu catagories");
  }

  return response.json();
}
