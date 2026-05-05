import { AlertTriangle } from 'lucide-react';

interface Props {
  message?: string;
}

export default function ErrorMessage({ message = 'Ocurrió un error inesperado.' }: Props) {
  return (
    <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
      <AlertTriangle size={18} />
      <span className="text-sm">{message}</span>
    </div>
  );
}
