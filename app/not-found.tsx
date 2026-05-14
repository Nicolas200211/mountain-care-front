import { ErrorView } from '../modules/error/views/ErrorView';
import { mockNotFoundError } from '../modules/error/mocks/Error.mock';

export default function NotFound() {
  return <ErrorView error={mockNotFoundError} />;
}
