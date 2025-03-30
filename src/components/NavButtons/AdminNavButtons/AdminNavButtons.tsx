import { List, ListItem, ListItemButton } from '@mui/material';
import { Link } from 'react-router';
export function AdminNavButtons() {
  return (
    <>
      <nav className="admin-nav">
        <List>
          <ListItem>
            <ListItemButton>
              <Link to="/">Главная</Link>
              {/* <NavButton to={'/'}>Главная</NavButton> */}
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>
              <Link to="/work">Работа</Link>
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>
              <Link to="/report">Отчёт</Link>
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>
              <Link to="/payments">Выплаты</Link>
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>
              <Link to="/settings">Настройки</Link>
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>
              <Link to="/work">Работа</Link>
            </ListItemButton>
          </ListItem>
        </List>
      </nav>
    </>
  );
}
