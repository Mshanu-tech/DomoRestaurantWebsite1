import { Link } from 'react-router-dom';
import { ChefHat } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center px-6 text-center">
      <ChefHat size={48} className="text-gold mb-6" strokeWidth={1.5} />
      <h1 className="font-display text-6xl font-bold mb-4">404</h1>
      <p className="text-muted mb-8 max-w-sm">
        Looks like this table hasn't been set. The page you're looking for doesn't exist.
      </p>
      <Button as={Link} to="/">Back to Home</Button>
    </div>
  );
}
