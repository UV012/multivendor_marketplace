import * as React from "react";

const HeartIcon: React.FC<React.SVGProps<SVGElement>> = (props) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width='40'
    height='45'
    viewBox='0 -5.61 50.501 50.501'
  >
    <path
      fill='#2d5be2'
      d='M628.411 139.67a2 2 0 0 1-.293.444l-20.3 20.391a2.14 2.14 0 0 1-2.611.329 2.1 2.1 0 0 1-.734-.479l-20.118-20.2a2.1 2.1 0 0 1-.5-.888 10.324 10.324 0 1 1 16.231-12.613l6 6.027 7.316-7.347a2.1 2.1 0 0 1 .507-.366 10.329 10.329 0 1 1 14.507 14.706Z'
      transform='translate(-581.076 -121.857)'
    ></path>
  </svg>
);

export default React.memo(HeartIcon);
