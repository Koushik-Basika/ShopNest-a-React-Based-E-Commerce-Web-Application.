import {Navigate,useLocation} from 'react-router-dom';
import {useShop} from '../context/ShopContext';
export default function ProtectedRoute({children}){const {user}=useShop();const location=useLocation();return user?children:<Navigate to="/login" replace state={{from:location}}/>;}