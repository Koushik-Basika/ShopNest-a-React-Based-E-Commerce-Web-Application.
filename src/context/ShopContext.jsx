import React, {createContext,useCallback,useContext,useEffect,useMemo,useState} from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import {localProducts} from '../data/demoData';
import {fetchRemoteProducts} from '../services/api';
import {hasSupabaseConfig,supabase} from '../services/supabase';
const ShopContext=createContext(null);
export function ShopProvider({children}) {
 const [products,setProducts]=useState(localProducts),[loading,setLoading]=useState(true),[apiNotice,setApiNotice]=useState('');
 const [cart,setCart]=useLocalStorage('shopnest-cart',[]),[wishlist,setWishlist]=useLocalStorage('shopnest-wishlist',[]);
 const [orders,setOrders]=useLocalStorage('shopnest-orders',[]),[user,setUser]=useLocalStorage('shopnest-user',null);
 useEffect(()=>{let active=true;(async()=>{try{const remote=await fetchRemoteProducts();if(active&&remote.length){const mapped=remote.map(p=>({...p,id:`api-${p.id}`,stock:12,source:'api'}));setProducts([...localProducts,...mapped]);}}catch{if(active)setApiNotice('Live catalogue is unavailable. Showing the complete local demo catalogue.');}finally{if(active)setLoading(false);}})();return()=>{active=false;};},[]);
 useEffect(()=>{if(!hasSupabaseConfig||!supabase)return;supabase.auth.getSession().then(({data})=>{if(data.session?.user)setUser({id:data.session.user.id,email:data.session.user.email,name:data.session.user.user_metadata?.full_name||data.session.user.email?.split('@')[0],provider:'supabase'});});const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>{setUser(session?.user?{id:session.user.id,email:session.user.email,name:session.user.user_metadata?.full_name||session.user.email?.split('@')[0],provider:'supabase'}:null);});return()=>subscription.unsubscribe();},[]);
 const addToCart=useCallback(product=>setCart(old=>{const found=old.find(x=>x.product.id===product.id);return found?old.map(x=>x.product.id===product.id?{...x,quantity:Math.min(x.quantity+1,99)}:x):[...old,{product,quantity:1}];}),[setCart]);
 const updateQty=(id,quantity)=>setCart(old=>old.map(x=>x.product.id===id?{...x,quantity:Math.max(1,Math.min(99,Number(quantity)||1))}:x));
 const removeFromCart=id=>setCart(old=>old.filter(x=>x.product.id!==id));
 const toggleWishlist=product=>setWishlist(old=>old.some(p=>p.id===product.id)?old.filter(p=>p.id!==product.id):[...old,product]);
 const isWishlisted=id=>wishlist.some(p=>p.id===id);
 const subtotal=cart.reduce((sum,x)=>sum+x.product.price*x.quantity,0);
 const value=useMemo(()=>({products,loading,apiNotice,cart,wishlist,orders,user,setUser,setOrders,addToCart,updateQty,removeFromCart,toggleWishlist,isWishlisted,subtotal}),[products,loading,apiNotice,cart,wishlist,orders,user,subtotal]);
 return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
export const useShop=()=>{const value=useContext(ShopContext);if(!value)throw new Error('useShop must be used inside ShopProvider');return value;};