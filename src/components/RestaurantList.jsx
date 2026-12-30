import { useQuery } from '@tanstack/react-query';
import { getRestaurantList } from '../api/restaurants.js';
import { useAppStore } from '../stores/useAppStore';
import { CATEGORIES } from '../constants/categories';
import * as S from './RestaurantList.styles';

const IMAGE_DIRECTORY = '/images';

function Restaurant({ restaurant }) {
  const selectRestaurant = useAppStore((state) => state.selectRestaurant);

  return (
    <S.RestaurantItem>
      <S.RestaurantButton type="button" onClick={() => selectRestaurant(restaurant)}>
        <S.RestaurantCategory>
          <S.CategoryIcon src={`${IMAGE_DIRECTORY}/category-${CATEGORIES[restaurant.category]}.png`} alt={restaurant.category} />
        </S.RestaurantCategory>
        <S.RestaurantInfo>
          <S.RestaurantName>{restaurant.name}</S.RestaurantName>
          <S.RestaurantDescription>{restaurant.description}</S.RestaurantDescription>
        </S.RestaurantInfo>
      </S.RestaurantButton>
    </S.RestaurantItem>
  );
}

export default function RestaurantList() {
  const category = useAppStore((state) => state.category);

  const {
    data: restaurantList = [],
    isLoadingError,
    isPending,
  } = useQuery({
    queryKey: ['restaurantList'],
    queryFn: getRestaurantList,
  });

  if (isLoadingError) {
    return <p>음식점 조회에 실패하였습니다.</p>;
  }

  if (isPending) {
    return <p>음식점을 불러오는 중입니다...</p>;
  }

  if (restaurantList.length === 0) {
    return <p>등록된 음식점이 없습니다.</p>;
  }

  function filterRestaurantList() {
    return category === '전체' ? restaurantList : restaurantList.filter((restaurant) => restaurant.category === category);
  }

  const filteredRestaurantList = filterRestaurantList();

  if (filteredRestaurantList.length === 0) {
    return <p>이 카테고리에 등록된 음식점이 없습니다.</p>;
  }

  return (
    <S.RestaurantListContainer>
      <ul>
        {filteredRestaurantList.map((restaurant) => (
          <Restaurant key={restaurant.id} restaurant={restaurant} />
        ))}
      </ul>
    </S.RestaurantListContainer>
  );
}
