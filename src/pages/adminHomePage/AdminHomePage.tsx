import { useState } from 'react';
import { Box, Tab, Tabs, Typography } from '@mui/material';
import {
  useGetLastMonthPlannerQuery,
  useGetLastWeekPlannerQuery,
  useGetTodayPlannerQuery,
  useGetYesterdayPlannerQuery,
} from '../../features/products/productsSlice';
import './AdminHomePage.css';
import AdminsWorkList from '@/components/AdminsWorkList/AdminsWorkList';
export function AdminHomePage() {
  const { data: todayPlannerList = [] } = useGetTodayPlannerQuery(null);
  const { data: yesterdayPlannerList = [] } = useGetYesterdayPlannerQuery(null);
  const { data: lastWeekPlannerList = [] } = useGetLastWeekPlannerQuery(null);
  const { data: lastMonthPlannerList = [] } = useGetLastMonthPlannerQuery(null);
  const [value, setValue] = useState(1);
  interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
  }

  function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}>
        {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
      </div>
    );
  }
  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box>
      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', display: 'flex' }}>
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            <Tab label="Показать данные за:" disabled {...a11yProps(0)} />
            <Tab label="Сегодня" {...a11yProps(1)} />
            <Tab label="Вчера" {...a11yProps(2)} />
            <Tab label="Неделя" {...a11yProps(3)} />
            <Tab label="Месяц" {...a11yProps(4)} />
          </Tabs>
        </Box>
        <CustomTabPanel value={value} index={1}>
          {todayPlannerList.length === 0 && (
            <Typography variant="h3" className="admin-home_header">
              Сегодня нет выполненых работ
            </Typography>
          )}
          {todayPlannerList.length >= 1 && <AdminsWorkList header={'Сделано сегодня'} planner={todayPlannerList} />}
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          {yesterdayPlannerList.length === 0 && (
            <Typography variant="h3" className="admin-home_header">
              За вчерашний день нет выполненых работ
            </Typography>
          )}
          {yesterdayPlannerList.length >= 1 && (
            <AdminsWorkList header={'Сделано вчера'} planner={yesterdayPlannerList}></AdminsWorkList>
          )}
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          {lastWeekPlannerList.length === 0 && (
            <Typography variant="h3" className="admin-home_header">
              За последнюю неделю нет выполненых работ
            </Typography>
          )}
          {lastWeekPlannerList.length >= 1 && (
            <AdminsWorkList header={'Сделано за неделю'} planner={lastWeekPlannerList}></AdminsWorkList>
          )}
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
          {lastMonthPlannerList.length === 0 && (
            <Typography variant="h3" className="admin-home_header">
              За последний месяц нет выполненых работ
            </Typography>
          )}
          {lastMonthPlannerList.length >= 1 && (
            <AdminsWorkList header={'Сделано за месяц'} planner={lastMonthPlannerList}></AdminsWorkList>
          )}
        </CustomTabPanel>
      </Box>
    </Box>
  );
}
