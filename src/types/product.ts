export type Category = {
  id: number;
  name: string;
  image: string;
  slug: string;
};

export type Product = {
  id: number;
  title: string;
  slug: string;
  price: number;
  description: string;
  category: Category;
  images: string[];
  creationAt: string;
  updatedAt: string;
};

export type CreateProductDTO = {
  title: string;
  price: number;
  description: string;
  categoryId: number;
  images: string[];
};

export type UpdateProductDTO = Partial<Omit<CreateProductDTO, "categoryId">> & {
  categoryId?: number;
};
