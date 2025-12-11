import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import ProductEditModal from "./components/ProductEditModal";
import { useProducts } from "./hooks/useProducts";
import type { Product } from "./types/product";
import type { ProductFormValues } from "./components/validations";

export default function App() {
  const { products, loading, error, create, update, remove, setPagination } =
    useProducts();
  const [editing, setEditing] = useState<Product | undefined>(undefined);

  const handleCreate = async (values: ProductFormValues) => {
    try {
      await create(values);
      toast.success("Producto creado");
    } catch (e: any) {
      toast.error(e?.message ?? "Error al crear");
    }
  };

  const handleUpdate = async (id: number, dto: any) => {
    try {
      await update(id, dto);
      toast.success("Producto actualizado");
    } catch (e: any) {
      toast.error(e?.message ?? "Error al actualizar");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await remove(id);
      toast.success("Producto eliminado");
    } catch (e: any) {
      toast.error(e?.message ?? "Error al eliminar");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Toaster position="top-right" />
      <div className="mx-auto max-w-5xl p-6 space-y-6">
        <header>
          <h1 className="text-2xl font-bold">Gestión de productos</h1>
          <p className="text-gray-600">Crear, listar, editar y eliminar.</p>
        </header>
        <ProductForm onSubmit={handleCreate} />
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {loading
              ? "Cargando..."
              : error
              ? `Error: ${error}`
              : `Total mostrados: ${products.length}`}
          </p>
          <div className="flex gap-2">
            <button
              className="rounded border px-3 py-1"
              onClick={() =>
                setPagination((p) => ({
                  ...p,
                  offset: Math.max(0, p.offset - p.limit),
                }))
              }
            >
              Anterior
            </button>
            <button
              className="rounded border px-3 py-1"
              onClick={() =>
                setPagination((p) => ({ ...p, offset: p.offset + p.limit }))
              }
            >
              Siguiente
            </button>
          </div>
        </div>

        <ProductTable
          products={products}
          onEdit={(p) => setEditing(p)}
          onDelete={handleDelete}
        />

        <ProductEditModal
          open={!!editing}
          product={editing}
          onClose={() => setEditing(undefined)}
          onUpdate={handleUpdate}
        />
      </div>
    </div>
  );
}
