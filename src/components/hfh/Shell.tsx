import Link from "next/link";
import { T, LangToggle } from "@/components/rehabverse/useLang";
import "@/app/hfh.css";

export function HfhShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="hfh">
      <div className="hfh-wrap">
        <header className="hfh-head">
          <Link href="/" className="hfh-brand"><span className="hfh-dot" aria-hidden="true" />Health for Her</Link>
          <nav className="hfh-nav" aria-label="Main">
            <Link href="/hystera-care"><T en="Hystera Care" ru="Hystera Care" /></Link>
            <Link href="/rehabverse/library"><T en="Exercises in 3D" ru="3D exercises" /></Link>
            <Link href="/rehabverse/login"><T en="Sign in" ru="Sign in" /></Link>
            <LangToggle />
          </nav>
        </header>
        {children}
        <footer className="hfh-foot">
          <p><T en="Health for Her gives exercise support led by a physiotherapist. It is not a diagnosis, not treatment and not for emergencies. Always follow your surgeon's and doctor's advice." ru="Health for Her physiotherapist ki nigrani mein exercise support deta hai. Ye diagnosis ya ilaaj nahi aur emergency ke liye nahi. Hamesha apne surgeon aur doctor ki hidayat par chalein." /></p>
          <Link href="/legal/privacy"><T en="Privacy" ru="Privacy" /></Link>
          <Link href="/legal/terms"><T en="Terms" ru="Terms" /></Link>
        </footer>
      </div>
    </div>
  );
}
