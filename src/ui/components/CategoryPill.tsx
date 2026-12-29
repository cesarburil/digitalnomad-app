import { Category, CategoryCode } from "@/src/domain/category/Category"
import { IconName } from "./Icon"
import Pill, { PillProps } from "./Pill"


export type CategoryPillProps = {
  category: Category
} & Pick<PillProps, "active" | "onPress">

export default function CategoryPill({ category, active, ...pillProps }: CategoryPillProps) {
  return <Pill active={active} label={category.name} iconName={converterIconMap[category.code]} {...pillProps} />
}

const converterIconMap: Record<CategoryCode, IconName> = {
  ADVENTURE: "Adventure",
  BEACH: "Beach",
  CULTURE: "Culture",
  FAVORITE: "Star",
  GASTRONOMY: "Gastronomy",
  HISTORY: "History",
  LUXURY: "Luxury",
  NATURE: "Nature",
  SHOPPING: "Shopping",
  URBAN: "Urban",
}