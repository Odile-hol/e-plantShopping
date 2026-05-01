import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './features/CartSlice';

/**
 * Nous utilisons configureStore qui inclut déjà les middlewares 
 * essentiels comme Redux Thunk par défaut.
 */
const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  // Optionnel : Désactive les avertissements de sérialisation pour les projets simples
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

// Petit bonus : Afficher l'état du store dans la console en développement
if (process.env.NODE_ENV === 'development') {
  store.subscribe(() => {
    console.log("Nouvel état du panier :", store.getState().cart.items);
  });
}

export default store;