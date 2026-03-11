// src/utils.js

export const login = (credentials) => {
  const loginUrl = `/login?username=${credentials.username}&password=${credentials.password}`;

  return fetch(loginUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  }).then((response) => {
    if (response.status < 200 || response.status >= 300) {
      throw new Error("Failed to login");
    }
  });
};

export const signup = (data) => {
  return fetch("/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  }).then((response) => {
    if (response.status < 200 || response.status >= 300) {
      throw new Error("Failed to sign up");
    }
  });
};

export const getMenus = (restId) => {
  return fetch(`/restaurant/${restId}/menu`).then((response) => {
    if (response.status < 200 || response.status >= 300) {
      throw new Error("Failed to fetch menu");
    }
    return response.json();
  });
};

export const getRestaurant = (restId) => {
  return fetch(`/restaurant/${restId}`).then((response) => {
    if (response.status < 200 || response.status >= 300) {
      throw new Error("Failed to fetch restaurant");
    }
    return response.json();
  });
};

export const getCart = () => {
  return fetch("/cart").then((response) => {
    if (response.status < 200 || response.status >= 300) {
      throw new Error("Failed to fetch shopping cart");
    }
    return response.json();
  });
};

export const checkout = () => {
  return fetch("/cart/checkout", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  }).then((response) => {
    if (response.status < 200 || response.status >= 300) {
      throw new Error("Failed to checkout");
    }
  });
};

export const addItemToCart = (itemId) => {
  const payload = {
    menu_id: itemId,
  };

  return fetch("/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  }).then((response) => {
    if (response.status < 200 || response.status >= 300) {
      throw new Error("Failed to add menu item to cart");
    }
  });
};
export const getRestaurants = () => {
  return fetch("/restaurants").then((response) => {
    if (response.status < 200 || response.status >= 300) {
      throw new Error("Failed to fetch restaurants");
    }
    return response.json();
  });
};
