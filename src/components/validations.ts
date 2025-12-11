import { z } from "zod";

export const productSchema = z.object({
  title: z.string().min(2, "Título muy corto"),
  price: z.coerce.number().min(0, "Precio debe ser >= 0"),
  description: z.string().min(10, "Descripción mínima de 10 caracteres"),
  categoryId: z.coerce.number().int().positive("Categoría requerida"),
  images: z.array(z.string().url("URL inválida")).min(1, "Al menos una imagen"),
});

export type ProductFormValues = z.infer<typeof productSchema>;