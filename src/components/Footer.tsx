import Image from "next/image";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const socials = [
  { href: "https://www.linkedin.com/in/skillnovalabs/", label: "LinkedIn", Icon: FaLinkedinIn, hoverClass: "hover:border-teal hover:text-teal" },
  { href: "https://www.instagram.com/skillnovalabs/", label: "Instagram", Icon: FaInstagram, hoverClass: "hover:border-[#e1306c] hover:text-[#e1306c]" },
  { href: "https://wa.me/923213188400", label: "WhatsApp", Icon: FaWhatsapp, hoverClass: "hover:border-[#25D366] hover:text-[#25D366]" },
  { href: "https://www.facebook.com/profile.php?id=61577949755918", label: "Facebook", Icon: FaFacebookF, hoverClass: "hover:border-[#1877f2] hover:text-[#1877f2]" },
  { href: "mailto:skillsnova@gmail.com", label: "Gmail", Icon: SiGmail, hoverClass: "hover:border-[#ea4335] hover:text-[#ea4335]" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line px-[6vw] py-11 flex flex-wrap items-center justify-between gap-4 text-muted text-[13px]">
      <div className="flex items-center gap-2.5">
        <Image src="/logo-skill-nova-labs.png" alt="Skill Nova Labs logo" width={36} height={36} className="h-9 w-9 rounded-[9px] object-cover" />
        <span className="text-ink">Skill Nova Labs</span>
      </div>
      <div className="flex items-center gap-3.5 flex-wrap">
        {socials.map(({ href, label, Icon, hoverClass }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            title={label}
            className={`w-[38px] h-[38px] rounded-[10px] border border-line flex items-center justify-center transition-colors ${hoverClass}`}
          >
            <Icon className="w-[18px] h-[18px]" />
          </a>
        ))}
      </div>
      <div>Built with care, one project at a time.</div>
      <div className="flex items-center gap-4 text-[12px]">
        <a href="/privacy" className="transition-colors hover:text-teal">Privacy</a>
        <a href="/terms" className="transition-colors hover:text-teal">Terms</a>
      </div>
    </footer>
  );
}
