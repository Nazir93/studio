import { Mail, Send } from "lucide-react";

export type ContactIconName =
  | "telegram"
  | "vk"
  | "dzen"
  | "vc"
  | "habr"
  | "dtf"
  | "teletype"
  | "devto"
  | "hashnode"
  | "mail";

const TEXT_MARKS: Partial<Record<ContactIconName, string>> = {
  vk: "VK",
  vc: "vc",
  habr: "Х",
  dtf: "DTF",
  teletype: "T",
  devto: "DEV",
  hashnode: "#",
};

export function ContactIcon({ name }: { name: ContactIconName }) {
  if (name === "telegram") return <Send size={17} strokeWidth={1.7} aria-hidden />;
  if (name === "mail") return <Mail size={17} strokeWidth={1.7} aria-hidden />;
  if (name === "dzen") {
    return (
      <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden>
        <path
          fill="currentColor"
          d="M12 2c.3 5.4 4.6 9.7 10 10-5.4.3-9.7 4.6-10 10-.3-5.4-4.6-9.7-10-10 5.4-.3 9.7-4.6 10-10Z"
        />
      </svg>
    );
  }
  return (
    <span aria-hidden className="text-[11px] font-bold leading-none tracking-normal normal-case">
      {TEXT_MARKS[name]}
    </span>
  );
}
