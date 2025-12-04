import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import { useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import { NavButtons } from '../../NavButtons';
import { MenuProps } from './Menu.types';

export function Menu({ isAdmin }: MenuProps) {
  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <NavButtons isAdmin={isAdmin} />
    </Box>
  );

  return (
    <>
      <MenuIcon
        role="button"
        data-testid="menu-icon"
        fontSize="large"
        sx={{ cursor: 'pointer', width: '50px' }}
        onClick={toggleDrawer(true)}
      />
      <Drawer open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </>
  );
}
