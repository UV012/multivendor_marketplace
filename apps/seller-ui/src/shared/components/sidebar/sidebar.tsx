'use client';
import useSeller from 'apps/seller-ui/src/hooks/useSeller';
import useSidebar from 'apps/seller-ui/src/hooks/useSidebar';
import { usePathname } from 'next/navigation';
import React, { useEffect } from 'react';
import Box from '../box';
import { Sidebar } from './sidebar.styles';
import Link from 'next/link';
import Logo from 'apps/seller-ui/src/assets/svgs/logo';
import SidebarItem from './sidebar.item';
import Home from 'apps/seller-ui/src/assets/icons/home';

export const SideBarWrapper = () => {
  const { activeSidebar, setActiveSidebar } = useSidebar();
  const pathname = usePathname();
  const { seller } = useSeller();

  console.log(seller);

  useEffect(() => {
    setActiveSidebar(pathname);
  }, [pathname, setActiveSidebar])

  const getIconColor = (route: string) => activeSidebar === route ? "#0085ff" : "#969696";

  return (
    <Box
      css = {{
        height: "100vh",
        zIndex: 202,
        position: "sticky",
        padding: "8px",
        top: "0",
        overflowY: "scroll",
        scrollbarWidth: "none",
      }}
      className = "sidebar-wrapper"
    >
      <Sidebar.Header>
        <Box>
          <Link href={"/"} className='flex justify-center text-center gap-2'>
            <Logo />
            <Box>
              <h3 className='text-xl font-medium text-[#ecedee]'>
                {seller?.shop?.name}
              </h3>
              <h5 className='font-medium pl-2 text-xs text-[#ecedeecf] whitespace-nowrap overflow-hidden text-ellipsis max-w-[170px]'>
                {seller?.shop?.address}
              </h5>
            </Box>
          </Link>
        </Box>
      </Sidebar.Header>
      <div className='block my-3 h-full'>
        <Sidebar.Body className='body sidebar'>
          <SidebarItem
            title='Dashboard'
            icon= {<Home fill={getIconColor("/dashboard")} />}
            isActive= {activeSidebar === '/dashboard'}
            href = "/dashboard"
          />
        </Sidebar.Body>
      </div>
    </Box>
  )
}

export default SideBarWrapper