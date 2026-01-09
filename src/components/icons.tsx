import type { SVGProps } from "react";

export function KidneyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14.5 2.5c4.7-1 8.5 3.33 6.5 7.5s-5.5 6-9 6-5.5-2-5.5-6S9.8 3.5 14.5 2.5z" />
      <path d="M13 14c-3.1 1.33-4.5 3.5-3 5.5s4 2.5 6.5 1c" />
    </svg>
  );
}

export function SmansamirLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM17 13h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"
      />
    </svg>
  );
}
