import { useForm } from "react-hook-form";
import type { Product } from "../types/product";
import type { UpdateProductDTO } from "../types/product";
import { useEffect } from "react";

type Props = {
  open: boolean;
  product?: Product;
  onClose: () => void;
  onUpdate: (id: number, dto: UpdateProductDTO) => Promise<void>;
};

export default function ProductEditModal({
  open,
  product,
  onClose,
  onUpdate,
}: Props) {
  const { register, handleSubmit, reset } =
    useForm<UpdateProductDTO>({
      defaultValues: {
        title: product?.title ?? "",
        price: undefined,
        description: product?.description ?? "",
      },
    });

  useEffect(() => {
    if (open && product) {
      reset({
        title: product.title,
        price: product.price,
        description: product.description,
      });
    }
  }, [product, open, reset]);

  if (!open || !product) return null;

  const submit = async (values: UpdateProductDTO) => {
    const payload = Object.fromEntries(
      Object.entries(values).filter(([_, v]) => v != null && v !== "")
    ) as UpdateProductDTO;
    await onUpdate(product.id, payload);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg rounded bg-white p-6 shadow">
        <h3 className="text-lg font-semibold">Editar producto</h3>
        <form onSubmit={handleSubmit(submit)} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium">Título</label>
            <input
              {...register("title")}
              className="mt-1 w-full rounded border px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Precio</label>
            <input
              type="number"
              step="0.01"
              {...register("price", { valueAsNumber: true })}
              className="mt-1 w-full rounded border px-3 py-2"
              placeholder={product.price.toString()}
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Descripción</label>
            <textarea
              rows={3}
              {...register("description")}
              className="mt-1 w-full rounded border px-3 py-2"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded px-4 py-2 border"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded bg-indigo-600 px-4 py-2 text-white"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
