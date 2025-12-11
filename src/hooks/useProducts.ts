import { useEffect, useState, useCallback } from "react";
import { api } from "../utils/api";
import type {
  Product,
  CreateProductDTO,
  UpdateProductDTO,
} from "../types/product";

type Pagination = { offset: number; limit: number };

export function useProducts(initial: Pagination = { offset: 0, limit: 10 }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState(initial);

  const list = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { offset, limit } = pagination;
      const { data } = await api.get<Product[]>(
        `/products?offset=${offset}&limit=${limit}`
      );
      setProducts(data);
    } catch (e: any) {
      setError(e?.message ?? "Error al listar productos");
    } finally {
      setLoading(false);
    }
  }, [pagination]);

  const create = useCallback(async (dto: CreateProductDTO) => {
    const { data } = await api.post<Product>("/products", dto);
    setProducts((prev) => [data, ...prev]);
    return data;
  }, []);

  const update = useCallback(async (id: number, dto: UpdateProductDTO) => {
    const { data } = await api.put<Product>(`/products/${id}`, dto);
    setProducts((prev) => prev.map((p) => (p.id === id ? data : p)));
    return data;
  }, []);

  const remove = useCallback(async (id: number) => {
    await api.delete<boolean>(`/products/${id}`);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  useEffect(() => {
    list();
  }, [list]);

  return {
    products,
    loading,
    error,
    pagination,
    setPagination,
    list,
    create,
    update,
    remove,
  };
}
