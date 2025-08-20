import { Accordion, AccordionDetails, AccordionSummary, Paper, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { IWorker } from 'types/user';
import { useGetWorkersListQuery } from '@/features/users/usersSlice';

export function Settings() {
  const { data } = useGetWorkersListQuery(null);
  return (
    <Paper>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h4">Рабочие</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {data &&
            data.map((worker: IWorker) => {
              return <Paper key={worker.id}>{worker.userName}</Paper>;
            })}
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h4">Продукция</Typography>
        </AccordionSummary>
        <AccordionDetails></AccordionDetails>
      </Accordion>
    </Paper>
  );
}
