import { AppError } from '../interfaces/Error.interface';

export const mockNotFoundError: AppError = {
  statusCode: 404,
  title: 'Página no encontrada',
  message: 'Lo sentimos, la página que estás buscando no existe o ha sido movida.',
};

export const mockServerError: AppError = {
  statusCode: 500,
  title: 'Error del servidor',
  message: 'Ha ocurrido un error inesperado. Por favor, intenta de nuevo más tarde.',
};
