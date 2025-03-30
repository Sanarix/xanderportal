import { useEffect, useState } from 'react';
import { Divider, Grid2, List, ListItem, Typography } from '@mui/material';
import { SERVER_URL } from '../../constants';
import { IPlannerItem } from './AdminHomePage.types';
import './AdminHomePage.css';
export function AdminHomePage() {
  const [planner, setPlanner] = useState([]);

  useEffect(() => {
    fetch(`${SERVER_URL}/getTodayPlanner`)
      .then((data) => data.json())
      .then((data) => {
        setPlanner(data);
      })
      .catch(() => {
        prompt('Не удалось выполнить запрос');
      });
  }, []);

  return (
    <>
      {planner.length === 0 && <h1 className="admin-home_header">Сегодня нет выполненых работ</h1>}
      {planner.length >= 1 && (
        <>
          <h1 className="home_header">Сделано сегодня</h1>
          <List>
            {planner.map((line: IPlannerItem) => {
              return (
                <ListItem key={line.id} sx={{ mb: '1.2em' }}>
                  <Grid2
                    container
                    direction="row"
                    sx={{ justifyContent: 'space-between', alignItems: 'space-between' }}>
                    <Typography>{line.product_name}</Typography>
                    <Typography>{line.count} шт.</Typography>
                  </Grid2>
                  <Divider />
                </ListItem>
              );
            })}
          </List>
        </>
      )}
    </>
  );
}
