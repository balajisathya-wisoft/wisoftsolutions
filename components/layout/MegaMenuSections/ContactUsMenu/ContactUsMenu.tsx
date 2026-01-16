import Image from "next/image";
import Link from "next/link";
import style from "./ContactUsMenu.module.css"

export default function ContactUsMenu() {
  return (
    <div className={`${style.wrapper} space-y-6 `}>
      <h2 className={`${style.main_title} font-semibold text-white`}>Contact Us</h2>
      <h3 className="text-xl font-bold xl:hidden 2xl:block">Let’s get in touch</h3>
      <p className="text-zinc-400 max-w-xl mb-15 xl:hidden 2xl:block">
        Connect with us to discuss your business goals, explore innovative strategies, and create a roadmap to propel your digital success.
      </p>
      <div className="wisoft">
        <Image
          src="/images/logo/png/wisoft-white-logo.png"
          alt="Wisoft Logo"
          width={120}
          height={40}
        />
      </div>
      <div className={style.email_wrapper}>
        <Link href="mailto:contact@wisoftsolutions.com">contact@wisoftsolutions.com</Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">

        <div>
          <h4 className={`${style.address_title} font-semibold text-white`} >United Arab Emirates</h4>
          <p className={`${style.address}`} >
            P.O. Box: 237159, M-38, Curve Building<br />
            Sheikh Zayed Road, Dubai<br />
            +971 4 321 0710
          </p>
        </div>

        <div>
          <h4 className={`${style.address_title} font-semibold text-white`}>India</h4>
          <p className={`${style.address}`}>
            Office - 001, Ground Floor, <br />
            Workafella, No 77/A Industrial Layout Koramangala, Bengaluru, Karnataka 560095 <br></br>
            +91 44 6638 4745
          </p>
        </div>

        
        <div>
          <h4 className={`${style.address_title} font-semibold text-white`}>Saudi Arabia</h4>
          <p className={`${style.address}`}>
            Office-163, Al–Wurud,<br />
            Riyadh, KSA<br />
            +966 50 8376256
          </p>
        </div>
         <div>
          <h4 className={`${style.address_title} font-semibold text-white`}>USA</h4>
          <p className={`${style.address}`}>
            101 S Garland Avenue<br />
            Ste108 Orlando, USA<br />
            +1.407.550.0301 x701
          </p>
        </div>
      </div>
    </div>
  );
}
