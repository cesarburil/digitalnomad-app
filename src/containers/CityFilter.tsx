import { ScrollView } from "react-native";
import { Category } from "../domain/category/Category";
import { Box } from "../ui/components/Box";
import CategoryPill from "../ui/components/CategoryPill";
import SearchInput from "../ui/components/SearchInput";


type CityFilterProps = {
  categories?: Category[];
  cityName: string;
  onChangeCityName: (cityName: string) => void;
  selectedCategoryId: string | null;
  onChangeSelectedCategoryId: (id: string | null) => void
}

export default function CityFilter({
  categories,
  cityName,
  onChangeCityName,
  selectedCategoryId,
  onChangeSelectedCategoryId }: CityFilterProps) {


  return (
    <Box>
      <Box paddingHorizontal="s14">
        <SearchInput
          placeholder="Qual seu próximo destino?"
          value={cityName}
          onChangeText={onChangeCityName} />
      </Box>
      <ScrollView bounces={false} horizontal showsHorizontalScrollIndicator={false}>
        <Box paddingHorizontal="s14" mt="s16" flexDirection="row" g="s10">
          {categories?.map(category =>
            <CategoryPill
              onPress={() => onChangeSelectedCategoryId(selectedCategoryId == category.id ? null : category.id)}
              key={category.id}
              active={category.id == selectedCategoryId}
              category={category}
            />)}
        </Box>
      </ScrollView>
    </Box>
  )
}