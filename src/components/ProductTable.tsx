import type { Product } from "../types/product";
import ProductRow from "./ProductRow";

type Props = {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
};

export default function ProductTable({ products, onEdit, onDelete }: Props) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
              ID
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
              Título
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
              Precio
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
              Categoría
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {products.map((p) => (
            <ProductRow
              key={p.id}
              product={p}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
