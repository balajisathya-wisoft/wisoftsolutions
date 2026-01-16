import Image from "next/image";
import Link from "next/link";
import styles from "./Navbar.module.css";
export default function NavbarEbook() {


  return (
    <header className="sticky top-0 z-50 bg-[#000] text-white shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-4  lg:px-4">
        {/* Logo */}
        <Link href="#">
          <Image
            src="/images/logo/png/wisoft-white-logo.png"
            alt="Wisoft Logo"
            width={100}
            height={40}
            priority
            className={styles.logoImage}
          />
        </Link>
      </div>
    </header>
  );
}
