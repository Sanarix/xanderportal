import { useEffect, useState } from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';
import { SERVER_URL } from '../../constants';
import { IPlannerItem } from './AdminHomePage.types';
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
      {planner.length === 0 && <h1 className="home_header">Сегодня нет выполненых работ</h1>}
      {planner.length >= 1 && (
        <>
          <h1 className="home_header">Сделано сегодня</h1>
          {planner.map((line: IPlannerItem) => {
            return (
              <Card key={line.id}>
                <CardContent>
                  <Box>
                    <Typography>${line.product_name}</Typography>
                    <Typography>{line.count}</Typography>
                  </Box>
                </CardContent>
              </Card>
            );
          })}
        </>
      )}
    </>
  );
}
{
  /* <Line key={line.id} text={line.product_name} count={line.count} />; */
}
