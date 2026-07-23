import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus } from 'lucide-react';
import { MENU_ITEMS } from '../data/content';
import Rating from '../components/ui/Rating';

export default function DishDetail() {
  const { id } = useParams();
  const item = MENU_ITEMS.find((i) => String(i.id) === String(id));

  if (!item) {
    return <Navigate to="/menu" replace />;
  }

  return (
    <div className="min-h-screen bg-bg px-4 pb-24 pt-24 sm:px-6 sm:pt-28 lg:px-10 lg:pt-32">
      <div className="mx-auto w-full max-w-4xl">
        <Link
          to="/menu"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-gold"
        >
          <ArrowLeft size={16} />
          Back to Full Menu
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-8 lg:grid-cols-2 lg:gap-12"
        >
          <div className="aspect-[4/3] overflow-hidden rounded-card border border-line">
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col">
            {item.tag && (
              <span className="mb-3 inline-block w-fit rounded-full bg-gold px-3 py-1 text-xs font-semibold text-bg">
                {item.tag}
              </span>
            )}

            <h1 className="mb-2 font-display text-3xl font-semibold sm:text-4xl">{item.name}</h1>

            <Rating value={item.rating} reviews={item.reviews} />

            <p className="mt-5 font-display text-3xl font-bold text-gold">
              ${item.price.toFixed(2)}
            </p>

            {item.description && (
              <p className="mt-5 leading-relaxed text-muted">{item.description}</p>
            )}

            {item.category && (
              <p className="mt-4 text-sm text-muted">
                Category: <span className="text-white">{item.category}</span>
              </p>
            )}

            <button
              type="button"
              aria-label={`Add ${item.name} to order`}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gold py-3.5 text-sm font-semibold text-bg transition-opacity duration-300 hover:opacity-90 sm:w-auto sm:px-8"
            >
              <Plus size={18} />
              Add to Order
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}