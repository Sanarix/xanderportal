import { List, ListItem, ListItemButton } from '@mui/material';
import { Link } from 'react-router';
export function AdminNavButtons() {
  return (
    <>
      <nav className="admin-nav">
        <List>
          <ListItem>
            <ListItemButton component={Link} to="/">
              Главная
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton component={Link} to="/work">
              Работа
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton component={Link} to="/report">
              Отчёт
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton component={Link} to="/payments">
              Выплаты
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
