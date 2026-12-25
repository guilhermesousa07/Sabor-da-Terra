import CartClient from "./CartClient";
export default function CartPage() { return <CartClient whatsapp={process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""}/>; }
