import { List, ListItem, ListItemButton } from '@mui/material';
import { Link } from 'react-router';
export function WorkerNavButtons() {
  return (
    <>
      <nav className="worker-nav">
        <List>
          <ListItem>
            <ListItemButton component={Link} to="/">
              Главная
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton component={Link} to="/settings">
              Настройки
            </ListItemButton>
          </ListItem>
        </List>
      </nav>
    </>
  );
}
