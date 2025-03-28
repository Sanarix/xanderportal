import { Box } from '@mui/material';
import { NavButtons } from '../../components/NavButtons';
import { SubHeaderProps } from './SubHeader.types';

export function SubHeader({ isUser, isAdmin }: SubHeaderProps) {
  return isUser ? (
    <Box>
      <NavButtons isAdmin={isAdmin}></NavButtons>
    </Box>
  ) : (
    <></>
  );
}
