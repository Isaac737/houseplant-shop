import { Link } from 'react-router-dom';
export default function LandingPage(){
  return (
    <div style={{height:'100vh',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',backgroundImage:'url(/plants-bg.svg)',backgroundSize:'cover',color:'#fff',textAlign:'center'}}>
      <h1 style={{fontSize:48,margin:0}}>GreenLeaf Haven</h1>
      <p style={{maxWidth:700,marginTop:16}}>Welcome to GreenLeaf Haven — your source of beautiful indoor plants that bring nature closer to home.</p>
      <Link to='/products' style={{marginTop:20,background:'#16a34a',padding:'12px 18px',color:'#fff',borderRadius:8}}>Get Started</Link>
    </div>
  );
}