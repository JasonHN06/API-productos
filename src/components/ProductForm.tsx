import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema, type ProductFormValues } from "./validations";
import { useState } from "react";

type Props = {
  onSubmit: (values: ProductFormValues) => Promise<void>;
};

export default function ProductForm({ onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm<ProductFormValues>({ resolver: zodResolver(productSchema) as any,
    defaultValues: {
      title: "",
      price: 0,
      description: "",
      categoryId: 0,
      images: [],
    },
  });

  const images = watch("images");
  const [imageInput, setImageInput] = useState("");

  const addImage = () => {
    if (!imageInput.trim()) return;
    try {
      new URL(imageInput);
      setValue("images", [...images, imageInput], { shouldValidate: true });
      setImageInput("");
    } catch {
      // opcional: mostrar error de URL inválida
    }
  };

  const removeImage = (index: number) => {
    setValue(
      "images",
      images.filter((_: any, i: number) => i !== index),
      { shouldValidate: true }
    );
  };

  const submit = async (values: ProductFormValues) => {
    await onSubmit(values);
    reset();
    setImageInput("");
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="space-y-4 p-4 bg-white rounded-lg shadow"
      aria-labelledby="product-form-title"
    >
      <h2 id="product-form-title" className="text-lg font-semibold">
        Crear producto
      </h2>
      <div>
        <label className="block text-sm font-medium">Título</label>
        <input
          {...register("title")}
          className="mt-1 w-full rounded border px-3 py-2"
          placeholder="Nombre del producto"
          aria-invalid={!!errors.title || undefined}
          aria-describedby={errors.title ? "error-title" : undefined}
        />
        {errors.title && (
          <p id="error-title" className="mt-1 text-sm text-red-600">
            {errors.title.message}
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Precio</label>
          <input
            type="number"
            step="0.01"
            {...register("price")}
            className="mt-1 w-full rounded border px-3 py-2"
            placeholder="0.00"
            aria-invalid={!!errors.price || undefined}
          />
          {errors.price && (
            <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium">Categoría ID</label>
          <input
            type="number"
            {...register("categoryId")}
            className="mt-1 w-full rounded border px-3 py-2"
            placeholder="1"
            aria-invalid={!!errors.categoryId || undefined}
          />
          {errors.categoryId && (
            <p className="mt-1 text-sm text-red-600">
              {errors.categoryId.message}
            </p>
          )}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium">Descripción</label>
        <textarea
          {...register("description")}
          className="mt-1 w-full rounded border px-3 py-2"
          rows={3}
          placeholder="Detalles del producto"
          aria-invalid={!!errors.description || undefined}
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600">
            {errors.description.message}
          </p>
        )}
      </div>
      <div>
        <label className="block text-sm font-medium">Imágenes</label>
        <div className="flex gap-2">
          <input
            value={imageInput}
            onChange={(e) => setImageInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addImage())}
            className="flex-1 rounded border px-3 py-2"
            placeholder="https://..."
          />
          <button
            type="button"
            onClick={addImage}
            className="rounded bg-blue-600 px-3 py-2 text-white"
          >
            Agregar
          </button>
        </div>
        <div className="mt-3 space-y-2">
          {images?.map((img: string, i: number) => (
            <div key={i} className="flex items-center gap-2">
              <img src={img} alt="" className="h-12 w-12 object-cover rounded" />
              <span className="text-sm truncate flex-1">{img}</span>
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="text-red-600 hover:text-red-800"
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
        {errors.images && (
          <p className="mt-1 text-sm text-red-600">
            {errors.images.message as string}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-50"
      >
        {isSubmitting ? "Guardando" : "Crear"}
      </button>
    </form>
  );
}
