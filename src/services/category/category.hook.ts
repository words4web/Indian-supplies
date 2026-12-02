import { useQuery } from "@tanstack/react-query";
import { categoryService } from "./category.service";

export const categoryKeys = {
  all: ["categories"] as const,
  lists: () => [...categoryKeys.all, "list"] as const,
  list: (filters: any) => [...categoryKeys.lists(), { filters }] as const,
};

const EMPTY_CATEGORY_SLUGS = new Set([
  "meat-paultry",
  "chicken-breasts",
  "chicken-legs-skined",
  "chicken-drumsticks",
  "whole-chicken-cut",
  "lamb-chops",
  "lamb-boneless",
  "lamb-minced",
  "lamb-shoulder",
  "lamb-kiidney",
  "goat-with-bone",
  "dipio",
  "fairy-liquid-3lt",
  "coke-bottles-1-5lt",
  "beers",
  "spirits",
]);

export const useCategories = (params?: { page?: number; limit?: number }) => {
  return useQuery({
    queryKey: categoryKeys.list(params || {}),
    queryFn: () => categoryService.list(params),
    select: (res: any) => {
      const categories = res?.data?.categories;
      if (!Array.isArray(categories)) return res;
      const nonEmpty = categories.filter(
        (c: any) => !EMPTY_CATEGORY_SLUGS.has(c?.slug),
      );
      const empty = categories.filter((c: any) =>
        EMPTY_CATEGORY_SLUGS.has(c?.slug),
      );
      return {
        ...res,
        data: {
          ...res.data,
          categories: [...nonEmpty, ...empty],
        },
      };
    },
  });
};
