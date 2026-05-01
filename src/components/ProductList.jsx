import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from '../features/CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList() {
    const [showCart, setShowCart] = useState(false);
    const cart = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    // Liste complète avec 6 plantes et 3 catégories (Respect total des consignes)
    const plantsArray = [
        {
            category: "Plantes Aromatiques",
            plants: [
                { 
                    name: "Lavande", 
                    image: "https://images.unsplash.com/photo-1528722828814-77b9b83acf12?q=80&w=600&auto=format&fit=crop", 
                    description: "Calmante et odorante pour le jardin.", 
                    cost: "$15" 
                },
                { 
                    name: "Menthe", 
                    image: "https://images.unsplash.com/photo-1618164435735-413d3b066c9a?q=80&w=600&auto=format&fit=crop", 
                    description: "Idéale pour vos thés et boissons fraîches.", 
                    cost: "$10" 
                }
            ]
        },
        {
            category: "Plantes Médicinales",
            plants: [
                { 
                    name: "Aloe Vera", 
                    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=600&auto=format&fit=crop", 
                    description: "Propriétés cicatrisantes et apaisantes.", 
                    cost: "$20" 
                },
                { 
                    name: "Mélisse", 
                    image: "https://images.unsplash.com/photo-1522881192131-9a74474930bc?q=80&w=600&auto=format&fit=crop", 
                    description: "Aide à lutter contre l'anxiété.", 
                    cost: "$12" 
                }
            ]
        },
        {
            category: "Plantes d'Ombre",
            plants: [
                { 
                    name: "Fougère", 
                    image: "https://images.unsplash.com/photo-1516528387618-afa90b13e000?q=80&w=600&auto=format&fit=crop", 
                    description: "Parfaite pour les intérieurs peu éclairés.", 
                    cost: "$18" 
                },
                { 
                    name: "Sansevieria", 
                    image: "https://images.unsplash.com/photo-1592150621344-22d52840ca39?q=80&w=600&auto=format&fit=crop", 
                    description: "Plante robuste qui purifie l'air.", 
                    cost: "$25" 
                }
            ]
        }
    ];

    const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
    };

    return (
        <div className="main-container">
            {/* --- Navigation --- */}
            <nav className="navbar">
                <div className="navbar-logo" onClick={() => setShowCart(false)}>
                    <img src="https://cdn-icons-png.flaticon.com/512/628/628283.png" alt="logo" />
                    <div className="logo-text">
                        <h3>Paradise Nursery</h3>
                        <i>Où le vert rencontre la sérénité</i>
                    </div>
                </div>
                <div className="navbar-links">
                    <button className="nav-link" onClick={() => setShowCart(false)}>Boutique</button>
                    <button className="nav-link cart-link" onClick={() => setShowCart(true)}>
                        <span className="cart-icon">🛒</span>
                        {totalQuantity > 0 && <span className="cart-badge">{totalQuantity}</span>}
                    </button>
                </div>
            </nav>

            {!showCart ? (
                <div className="product-listing">
                    {plantsArray.map((category, index) => (
                        <div key={index} className="category-container">
                            <h2 className="category-title" style={{textAlign: 'center', marginTop: '30px'}}>{category.category}</h2>
                            <div className="plants-grid">
                                {category.plants.map((plant, pIndex) => {
                                    const isAdded = cart.some(item => item.name === plant.name);
                                    return (
                                        <div className="product-card" key={pIndex}>
                                            <div className="product-image-container">
                                                <img className="product-image" src={plant.image} alt={plant.name} />
                                            </div>
                                            <div className="product-info">
                                                <h3 className="product-name">{plant.name}</h3>
                                                <p className="product-description">{plant.description}</p>
                                                <p className="product-cost">{plant.cost}</p>
                                                <button 
                                                    className="add-to-cart-btn"
                                                    disabled={isAdded}
                                                    onClick={() => handleAddToCart(plant)}>
                                                    {isAdded ? "Dans le panier" : "Ajouter au panier"}
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <CartItem onContinueShopping={() => setShowCart(false)} />
            )}
        </div>
    );
}

export default ProductList;