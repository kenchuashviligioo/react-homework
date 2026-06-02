import Logo from "./header/Logo";
import NavBar from "./header/NavBar";

export default function Header() {
  return (
    <>
      <header className="px-41.25 py-16 flex justify-between">
        <Logo />
        <NavBar />
      </header>
    </>
  );
}
