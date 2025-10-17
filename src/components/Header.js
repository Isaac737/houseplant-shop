import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Header(){
  const total = useSelector(s => s.cart.items.reduce((a,b)=>a+(b.quantity||0),0));
  return (
    <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:12,background:'#047857',color:'#fff'}}>
      <div style={{fontWeight:700}}>GreenLeaf Haven</div>
      <nav style={{display:'flex',gap:18,alignItems:'center'}}>
        <Link to="/products">Products</Link>
        <Link to="/cart">🛒 {total}</Link>
      </nav>
    </header>
  );
}