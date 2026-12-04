"use client";
import { useActionState } from "react";
import Image from "next/image";
import { login } from "@/lib/actions";

export default function Login() {
  const [state, action, pending] = useActionState(login, null);
  return (<div className="login"><form className="panel" action={action}>
    <Image src="/brand/logo.png" alt="Comfy Covers" width={90} height={90} />
    <h3>Admin sign in</h3>
    <div className="f" style={{ width: "100%", textAlign: "left" }}><label htmlFor="pw">Password</label><input className="in" id="pw" name="password" type="password" required autoFocus /></div>
    {state?.error && <div className="alert err" role="alert" style={{ width: "100%" }}>{state.error}</div>}
    <button className="btn primary" disabled={pending} style={{ width: "100%" }}>{pending ? "Signing in…" : "Sign in"}</button>
  </form></div>);
}
