import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/generic/Navbar";
import HomeScreen from "@/components/home/HomeScreen";
export default function Home() {
  return (
    <div>
      <CartProvider>
        <Navbar />
        <HomeScreen />
      </CartProvider>
    </div>
  );
}
