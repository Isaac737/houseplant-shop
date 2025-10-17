import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import ProductCard from '../components/ProductCard';

export default function ProductListing(){
  const dispatch = useDispatch();
  const cart = useSelector(s => s.cart.items);
  const plants = [
    { id: 1, name: "Monstera", price: 299, category: "Large", img: "/monstera.svg" },
    { id: 2, name: "Snake Plant", price: 199, category: "Medium", img: "/snake.svg" },
    { id: 3, name: "Succulent", price: 99, category: "Small", img: "/succulent.svg" },
    { id: 4, name: "Peace Lily", price: 249, category: "Medium", img: "/lily.svg" },
    { id: 5, name: "Fern", price: 159, category: "Small", img: "/fern.svg" },
    { id: 6, name: "Rubber Plant", price: 289, category: "Large", img: "/rubber.svg" },
  ];

  const isInCart = (id) => cart.some(i => i.id === id);

  return (
    <div style={{padding:20}}>
      <h2>Our Plants</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16,marginTop:12}}>
        {plants.map(p=> (
          <ProductCard key={p.id} p={p} onAdd={(pl)=>dispatch(addToCart(pl))} disabled={isInCart(p.id)} />
        ))}
      </div>
      <div style={{marginTop:20}}>
        <h4>Categories</h4>
        <div style={{display:'flex',gap:8}}>
          <span style={{padding:6,background:'#f1f5f9',borderRadius:6}}>Large</span>
          <span style={{padding:6,background:'#f1f5f9',borderRadius:6}}>Medium</span>
          <span style={{padding:6,background:'#f1f5f9',borderRadius:6}}>Small</span>
        </div>
      </div>
    </div>
  );
}