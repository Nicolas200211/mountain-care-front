import Link from 'next/link';
import { AppError } from '../interfaces/Error.interface';

interface ErrorViewProps {
  error: AppError;
}

export const ErrorView = ({ error }: ErrorViewProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] p-4 w-full">
      <div className="bg-white dark:bg-[#161616] border border-gray-200 dark:border-white/5 rounded-2xl p-8 md:p-12 shadow-xl dark:shadow-2xl flex flex-col items-center text-center hover:border-rose-300 dark:hover:border-rose-500/30 transition-all duration-300 max-w-lg w-full relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-rose-500 rounded-b-full shadow-[0_0_20px_rgba(244,63,94,0.5)]"></div>
        
        <h1 className="text-7xl font-mono font-bold text-rose-500 mb-4 tracking-tighter">
          {error.statusCode}
        </h1>
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          {error.title}
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 max-w-sm">
          {error.message}
        </p>
        <Link 
          href="/" 
          className="font-mono text-sm font-medium text-gray-700 dark:text-white bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 px-6 py-3 rounded-xl transition-all duration-300"
        >
          &lt; RETORNAR /&gt;
        </Link>
      </div>
    </div>
  );
};
