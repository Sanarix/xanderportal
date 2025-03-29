import { Button, styled } from '@mui/material';
import { Link } from 'react-router-dom';
import { NavButtonProps } from './NavButton.types';

export function NavButton(props: NavButtonProps) {
  const NavButton = styled(Button)({
    color: 'white',
    backgroundColor: 'white',
  });
  return (
    <NavButton variant="contained">
      <Link className={'nav-button nav-link'} {...props}>
        {props.children}
      </Link>
    </NavButton>
  );
}
