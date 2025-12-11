import type { Product } from "../types/product";

type Props = {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
};

export default function ProductRow({ product, onEdit, onDelete }: Props) {
  return (
    <tr>
      <td className="px-4 py-3 text-sm">{product.id}</td>
      <td className="px-4 py-3 text-sm">{product.title}</td>
      <td className="px-4 py-3 text-sm">${product.price}</td>
      <td className="px-4 py-3 text-sm">{product.category?.name}</td>
      <td className="px-4 py-3">
        <div className="flex gap-2">
          <button
            className="rounded bg-indigo-600 px-3 py-1 text-white hover:bg-indigo-700"
            onClick={() => onEdit(product)}
          >
            Editar
          </button>
          <button
            className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
            onClick={() => onDelete(product.id)}
          >
            Eliminar
          </button>
        </div>
      </td>
    </tr>
  );
}
