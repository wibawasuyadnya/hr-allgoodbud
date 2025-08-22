// app/page.tsx
import { redirect } from "next/navigation";

export default async function Home() {
redirect("/dashboard"); 
return null; // This is just to satisfy the return type, as redirect does not return a component.   
}