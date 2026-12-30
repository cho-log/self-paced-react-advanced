const RESTAURANT_LIST_URL = 'http://localhost:3000/restaurants';

export async function getRestaurantList() {
  const response = await fetch(RESTAURANT_LIST_URL);

  if (!response.ok) {
    throw new Error(`음식점 조회 실패: ${response.status}`);
  }

  return response.json();
}

export async function addRestaurant(restaurant) {
  const response = await fetch(RESTAURANT_LIST_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(restaurant),
  });

  if (!response.ok) {
    throw new Error(`음식점 저장 실패: ${response.status}`);
  }
}
