type IconName =
  | "sparkles" | "search" | "home" | "puzzle" | "film" | "letters" | "backpack"
  | "star" | "user" | "folder" | "brain" | "sprout" | "toolbox" | "key"
  | "mail" | "shield" | "book" | "plus" | "handshake" | "lock" | "megaphone" | "menu" | "expand" | "one" | "two" | "three" | "clock";

const PATHS: Record<IconName, string> = {
  sparkles: "M12 3l1.8 4.6L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.9L12 3zM18 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1z",
  search: "M10.5 4a6.5 6.5 0 104.03 11.6l4.43 4.44 1.42-1.42-4.44-4.43A6.5 6.5 0 0010.5 4zm0 2a4.5 4.5 0 110 9 4.5 4.5 0 010-9z",
  home: "M12 3l9 8h-2.5v9h-5v-6h-3v6h-5v-9H3l9-8z",
  puzzle: "M10 3a2 2 0 012 2c0 .6-.2 1-.5 1.4h3.5a1 1 0 011 1V11c.4-.3.8-.5 1.4-.5a2 2 0 010 4c-.6 0-1-.2-1.4-.5V18a1 1 0 01-1 1h-3.5c.3.4.5.8.5 1.4a2 2 0 11-4 0c0-.6.2-1 .5-1.4H6a1 1 0 01-1-1v-3.5c-.4.3-.8.5-1.4.5a2 2 0 110-4c.6 0 1 .2 1.4.5V7.5a1 1 0 011-1h3.5A2 2 0 0110 3z",
  film: "M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zm1 2v2h2V7H5zm12 0v2h2V7h-2zM5 15v2h2v-2H5zm12 0v2h2v-2h-2zM10 7v10h4V7h-4z",
  letters: "M3 6h4l2 7 2-7h4l2 7 2-7h2l-3 12h-3l-2-6-2 6H7L3 6z",
  backpack: "M9 3h6a1 1 0 011 1v1.2A5 5 0 0119 10v9a2 2 0 01-2 2H7a2 2 0 01-2-2v-9a5 5 0 013-4.8V4a1 1 0 011-1zm1 2v.5h4V5h-4zm-2 6v2h8v-2H8zm1 5v3h6v-3H9z",
  star: "M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.9L12 3.5z",
  user: "M12 4a4 4 0 110 8 4 4 0 010-8zm0 10c4.4 0 8 2.2 8 5v1H4v-1c0-2.8 3.6-5 8-5z",
  folder: "M3 6a1 1 0 011-1h5l2 2h8a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V6z",
  brain: "M9 4a3 3 0 013 3v10a3 3 0 01-6 0 3 3 0 01-1-5.8A3 3 0 016.5 5 3 3 0 019 4zm6 0a3 3 0 013 2.2A3 3 0 0119 12a3 3 0 01-1 5.8 3 3 0 01-6 0V7a3 3 0 013-3z",
  sprout: "M12 21v-6m0 0c0-3.3-2.7-6-6-6H4c0 3.3 2.7 6 6 6h2zm0-6c0-3.3 2.7-6 6-6h2c0 3.3-2.7 6-6 6h-2z",
  toolbox: "M3 9a2 2 0 012-2h4V6a2 2 0 012-2h2a2 2 0 012 2v1h4a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V9zm6-2h6V6h-6v1zM3 12h18",
  key: "M14 3a7 7 0 00-6.7 9L3 16.3V21h4.7l1.5-1.5V18h1.5l1.5-1.5v-1.3l1-.5A7 7 0 1014 3zm2 3.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3z",
  mail: "M3 6a1 1 0 011-1h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6zm2 1.6V17h14V7.6l-7 4.4-7-4.4z",
  shield: "M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-3z",
  book: "M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z",
  plus: "M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7V4z",
  handshake: "M9 11.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7zm7.5 0a3 3 0 100-6 3 3 0 000 6zM2 20.5c0-3.1 3.1-5.5 7-5.5s7 2.4 7 5.5V21H2v-.5zm15.9.5v-.5c0-1.7-.7-3.2-1.8-4.3 3.4.3 5.9 2.2 5.9 4.6V21h-4.1z",
  lock: "M12 3a4 4 0 014 4v2h1a1 1 0 011 1v9a1 1 0 01-1 1H7a1 1 0 01-1-1v-9a1 1 0 011-1h1V7a4 4 0 014-4zm0 2a2 2 0 00-2 2v2h4V7a2 2 0 00-2-2zm0 8a1.5 1.5 0 011 2.6V18h-2v-2.4A1.5 1.5 0 0112 13z",
  megaphone: "M4 10v4a1 1 0 001 1h2l3 4h2v-4h1l6 3V5l-6 3H5a1 1 0 00-1 1z",
  menu: "M4 7h16v2H4V7zm0 5h16v2H4v-2zm0 5h16v2H4v-2z",
  expand: "M4 9V4h5v2H6v3H4zm11-5h5v5h-2V6h-3V4zM4 15h2v3h3v2H4v-5zm14 0h2v5h-5v-2h3v-3z",
  one: "M11 4h2v16h-2V6.8L8.6 8.2 7.6 6.4 11 4z",
  two: "M7 7a4 4 0 018 0c0 1.6-.9 2.7-2.2 3.8L9 14h6v2H6v-1.8l5-4.1c1-.8 1.6-1.4 1.6-2.4A2 2 0 009 7.6L7 7z",
  three: "M8 7a3.6 3.6 0 016.6 1.9c0 1.2-.6 2-1.7 2.6 1.3.5 2.1 1.5 2.1 2.9A3.9 3.9 0 018 17.6L7.4 15.7A2.6 2.6 0 0012 13.4c0-1-.7-1.6-1.9-1.6H9v-1.7h1c1 0 1.6-.5 1.6-1.4A1.9 1.9 0 009 7.6L8 7z",
  clock: "M12 3a9 9 0 100 18 9 9 0 000-18zm0 2a7 7 0 110 14 7 7 0 010-14zm-1 3h2v4.6l3.2 1.9-1 1.7L11 13.6V8z",
};

export function Icon({ name, className = "h-5 w-5" }: { name: IconName | string; className?: string }) {
  const d = PATHS[name as IconName] ?? PATHS.sparkles;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} fill="currentColor">
      <path d={d} />
    </svg>
  );
}
