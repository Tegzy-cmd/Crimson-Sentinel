import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="M14.5 9.5a2.5 2.5 0 0 1-5 0" />
      <path d="M9.5 14.5a2.5 2.5 0 0 1 5 0" />
      <path d="m12 12-1-1" />
      <path d="m13 13 1 1" />
    </svg>
  ),
};
