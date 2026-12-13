type IconName =
  | "sparkles" | "search" | "home" | "puzzle" | "film" | "letters" | "backpack"
  | "star" | "user" | "folder" | "brain" | "sprout" | "toolbox" | "key"
  | "mail" | "shield" | "book" | "plus" | "handshake" | "lock" | "megaphone" | "menu" | "expand" | "one" | "two" | "three" | "clock"
  | "play" | "pause" | "reset" | "close" | "check" | "download" | "upload" | "link" | "gamepad"
  | "image" | "video" | "audio" | "pdf" | "word" | "sheet" | "slides" | "paperclip" | "external" | "palette" | "alert" | "next" | "stop" | "up" | "down" | "target" | "school" | "clipboard" | "graduation" | "robot" | "message" | "gift" | "calendar"
  | "pen" | "scissors" | "tag" | "map" | "arrows";

import { EMOJI_ICON } from "@/lib/emoji-icons";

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
  play: "M8 5l11 7-11 7V5z",
  pause: "M7 5h4v14H7V5zm6 0h4v14h-4V5z",
  reset: "M12 5V2L7.5 6.5 12 11V8a4 4 0 11-4 4H6a6 6 0 106-7z",
  close: "M6.4 5L12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4z",
  check: "M9.6 16.2L4.8 11.4 3.4 12.8l6.2 6.2L20.6 8 19.2 6.6z",
  download: "M11 3h2v9h3.5L12 17.5 7.5 12H11V3zM5 19h14v2H5v-2z",
  upload: "M11 21h2v-9h3.5L12 6.5 7.5 12H11v9zM5 3h14v2H5V3z",
  link: "M9.5 7.5l1.4 1.4-3.2 3.2a2 2 0 002.8 2.8l3.2-3.2 1.4 1.4-3.2 3.2a4 4 0 01-5.6-5.6l3.2-3.2zm5 9l-1.4-1.4 3.2-3.2a2 2 0 00-2.8-2.8l-3.2 3.2-1.4-1.4 3.2-3.2a4 4 0 015.6 5.6l-3.2 3.2z",
  gamepad: "M7 7h10a5 5 0 015 5 4 4 0 01-7.2 2.4L14 13h-4l-.8 1.4A4 4 0 012 12a5 5 0 015-5zm0 3a1 1 0 100 2 1 1 0 000-2zm10 .5a1 1 0 100 2 1 1 0 000-2z",
  image: "M4 5h16v14H4V5zm2 2v7l3-3 3 3 3-4 3 4V7H6z",
  video: "M4 6h11a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1zm13 4l4-3v10l-4-3v-4z",
  audio: "M9 19a3 3 0 110-6 3 3 0 010 6zm3-3V4l8-2v9a3 3 0 11-2-2.8V5.6l-4 1V16h-2z",
  pdf: "M6 2h7l5 5v15H6V2zm6 1.7V8h4.3L12 3.7zM8 12h8v1.6H8V12zm0 3h8v1.6H8V15zm0-6h3v1.6H8V9z",
  word: "M6 2h7l5 5v15H6V2zm6 1.7V8h4.3L12 3.7zM8 12h1.6l.9 4 1-4h1.6l1 4 .9-4H16l-1.7 6h-1.6l-1-3.8-1 3.8H9L7.3 12H8z",
  sheet: "M4 4h16v16H4V4zm2 2v3h5V6H6zm7 0v3h5V6h-5zM6 11v3h5v-3H6zm7 0v3h5v-3h-5zM6 16v2h5v-2H6zm7 0v2h5v-2h-5z",
  slides: "M3 4h18v12H3V4zm8 14h2v2h3v2H8v-2h3v-2z",
  paperclip: "M16.5 7.5l-6.4 6.4a1.5 1.5 0 002.1 2.1l6.4-6.4a3.5 3.5 0 00-5-5L6 12.2a5.5 5.5 0 007.8 7.8l4.6-4.6-1.4-1.4-4.6 4.6a3.5 3.5 0 01-5-5l7.6-7.6a1.5 1.5 0 012.1 2.1z",
  external: "M14 3h7v7h-2V6.4l-8.3 8.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H7v10h10v-4h2v6H5V5z",
  palette: "M12 3a9 9 0 000 18c1.2 0 2-.8 2-1.8 0-.6-.3-1-.6-1.4-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 004-4C21 6.3 17 3 12 3zM7.5 8a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm4-2a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm5 1a1.5 1.5 0 110 3 1.5 1.5 0 010-3z",
  alert: "M12 3l10 18H2L12 3zm-1 6v6h2V9h-2zm0 8v2h2v-2h-2z",
  next: "M4 5l8 7-8 7V5zm10 0h2v14h-2V5z",
  stop: "M6 6h12v12H6z",
  up: "M12 4l7 8h-4v8H9v-8H5l7-8z",
  down: "M12 20l-7-8h4V4h6v8h4l-7 8z",
  target: "M12 3a9 9 0 100 18 9 9 0 000-18zm0 2a7 7 0 110 14 7 7 0 010-14zm0 3a4 4 0 100 8 4 4 0 000-8zm0 2a2 2 0 110 4 2 2 0 010-4z",
  school: "M12 3l9 5v2H3V8l9-5zM5 11h2v7H5v-7zm6 0h2v7h-2v-7zm6 0h2v7h-2v-7zM3 19h18v2H3v-2z",
  clipboard: "M9 3h6v2h3v16H6V5h3V3zm-1 8v2h8v-2H8zm0 4v2h5v-2H8z",
  graduation: "M12 4l10 4-10 4L2 8l10-4zm-6 7.2l6 2.4 6-2.4V15c0 1.7-2.7 3-6 3s-6-1.3-6-3v-3.8z",
  robot: "M9 3h6v2h2a2 2 0 012 2v9a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2h2V3zM8 9v2h2V9H8zm6 0v2h2V9h-2zM8 14h8v2H8v-2z",
  message: "M4 4h16a1 1 0 011 1v11a1 1 0 01-1 1H9l-5 4V5a1 1 0 011-1z",
  gift: "M4 11h16v10H4V11zm-1-5h7V4h2v2h7v4H3V6zm9 5h2v10h-2V11z",
  calendar: "M7 2h2v2h6V2h2v2h2a1 1 0 011 1v16H4V5a1 1 0 011-1h2V2zM6 9v10h12V9H6z",
  pen: "M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
  scissors: "M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64zM6 8a2 2 0 110-4 2 2 0 010 4zm0 12a2 2 0 110-4 2 2 0 010 4zm6-7.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3z",
  tag: "M21.41 11.58l-9-9A2 2 0 0011 2H4a2 2 0 00-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42zM6.5 8A1.5 1.5 0 115 6.5 1.5 1.5 0 016.5 8z",
  map: "M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z",
  arrows: "M16 13v3l5-4-5-4v3H8V8l-5 4 5 4v-3h8z",
};

export function Icon({ name, className = "h-5 w-5" }: { name: IconName | string; className?: string }) {
  const resolved = EMOJI_ICON[name] ?? name;
  const d = PATHS[resolved as IconName] ?? PATHS.sparkles;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} fill="currentColor">
      <path d={d} />
    </svg>
  );
}
