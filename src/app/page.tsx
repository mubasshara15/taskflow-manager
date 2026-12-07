import {getSession} from "@/lib/session";import {redirect} from "next/navigation";export default async function Home(){const s=await getSession();redirect(s?"/dashboard":"/login");}
