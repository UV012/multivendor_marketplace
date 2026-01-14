import * as React from "react";

const CartIcon: React.FC<React.SVGProps<SVGElement>> = (props) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width='55'
    height='55'
    fill='none'
    viewBox='0 0 24 24'
  >
    <path
      fill='#4296FF'
      fillRule='evenodd'
      d='M4 3a1 1 0 0 0 0 2h1a1 1 0 0 1 .989.848l.278 4.464A5 5 0 0 0 11.257 15H16a5 5 0 0 0 0-10H7.83A3 3 0 0 0 5 3z'
      clipRule='evenodd'
    ></path>
    <path
      fill='#152C70'
      d='M12 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0M16 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4'
    ></path>
  </svg>
);

export default React.memo(CartIcon);
