
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";

export default async function Home() {
  const cookiesStore = await cookies()
  const jwtToken =  cookiesStore.get('jwtToken')
  if(jwtToken){
          redirect('/dashboard')
      }
  return (
    <div className="nav-bar">
      <Link href='/auth/login'>Sign In</Link>
      <Link href='/auth/register'>Register</Link>
    </div>
  );
}
