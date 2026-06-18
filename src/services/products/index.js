import { useQuery } from "@tanstack/react-query";
import { productsData } from "../../constants/productsData";

const useGetProductList = (
  search = "",
  sortBy = "",
  order = "",
  page = 1,
  limit = 200
) => {
  return useQuery({
    queryKey: ["products", search, sortBy, order, page, limit],
    queryFn: async () => {
      // 1. Filter by search query
      let filtered = [...productsData];
      if (search) {
        const query = search.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.title.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
      }

      // 2. Sort results
      if (sortBy) {
        filtered.sort((a, b) => {
          let valA = a[sortBy];
          let valB = b[sortBy];

          if (sortBy === "price") {
            return order === "desc" ? valB - valA : valA - valB;
          }

          if (typeof valA === "string") {
            valA = valA.toLowerCase();
            valB = valB.toLowerCase();
          }

          if (valA < valB) return order === "desc" ? 1 : -1;
          if (valA > valB) return order === "desc" ? -1 : 1;
          return 0;
        });
      }

      // 3. Paginate results
      const total = filtered.length;
      const skip = (page - 1) * limit;
      const paginated = filtered.slice(skip, skip + limit);

      return {
        products: paginated,
        total,
        skip,
        limit,
      };
    },
    keepPreviousData: true,
  });
};

const useGetProductDetail = (id) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const product = productsData.find((p) => p.id === Number(id));
      if (!product) throw new Error("Product not found");
      return product;
    },
  });
};

export { useGetProductList, useGetProductDetail };

