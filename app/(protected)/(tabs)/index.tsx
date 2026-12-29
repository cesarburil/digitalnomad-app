import { Box } from '@/src/components/Box';
import CityCard from '@/src/components/CityCard';
import Screen from '@/src/components/Screen';
import CityFilter from '@/src/containers/CityFilter';
import { useCategoryFindAll } from '@/src/domain/category/operations/useCategoryFindAll';
import { CityPreview } from '@/src/domain/city/City';
import { useCityFindAll } from '@/src/domain/city/operations/useCityFindAll';
import useDebounce from '@/src/hooks/useDebounce';
import useAppTheme from '@/src/theme/useAppTheme';
import { useScrollToTop } from '@react-navigation/native';
import { useRef, useState } from 'react';
import { ListRenderItemInfo } from 'react-native';
import Animated, { FadingTransition } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {

  const [cityName, setCityName] = useState('');

  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>()

  const debounced = useDebounce(cityName);

  const { data: cities } = useCityFindAll({
    name: debounced,
    categoryId: selectedCategoryId
  });

  const { top } = useSafeAreaInsets();

  const { data: categories } = useCategoryFindAll();

  const flatListRef = useRef(null);
  useScrollToTop(flatListRef);

  const { spacing } = useAppTheme();

  function renderItemCesar({ item }: ListRenderItemInfo<CityPreview>) {
    return <Box paddingHorizontal='s14'><CityCard cityPreview={item} /></Box>
  }


  return (
    <Screen>

      <Animated.FlatList
        itemLayoutAnimation={FadingTransition.duration(500)}
        contentContainerStyle={{ paddingTop: top, gap: spacing.s10, paddingBottom: spacing.s10 }}
        showsVerticalScrollIndicator={false}
        data={cities}
        renderItem={renderItemCesar}
        ref={flatListRef}
        ListHeaderComponent={
          <CityFilter
            categories={categories}
            cityName={cityName}
            onChangeCityName={setCityName}
            selectedCategoryId={selectedCategoryId!}
            onChangeSelectedCategoryId={setSelectedCategoryId}
          />
        } />

    </Screen>
  );
}

