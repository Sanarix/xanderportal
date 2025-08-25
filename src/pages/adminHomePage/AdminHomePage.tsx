import { useEffect, useState } from 'react';
import { Box, CircularProgress, styled, Tab, Tabs, Typography } from '@mui/material';
import {
  useLazyGetLastMonthPlannerQuery,
  useLazyGetLastWeekPlannerQuery,
  useGetTodayPlannerQuery,
  useLazyGetYesterdayPlannerQuery,
} from '../../features/products/productsSlice';
import './AdminHomePage.css';
import AdminsWorkList from '@/components/AdminsWorkList/AdminsWorkList';

export function AdminHomePage() {
  const [value, setValue] = useState(1);

  const { data: todayPlannerList = [], isLoading: isLoadingToday } = useGetTodayPlannerQuery(null);
  const [triggerYesterday, { data: yesterdayPlannerList = [], isLoading: isLoadingYesterday }] =
    useLazyGetYesterdayPlannerQuery();
  const [triggerLastWeek, { data: lastWeekPlannerList = [], isLoading: isLoadingLastWeek }] =
    useLazyGetLastWeekPlannerQuery();
  const [triggerLastMonth, { data: lastMonthPlannerList = [], isLoading: isLoadingLastMonth }] =
    useLazyGetLastMonthPlannerQuery();

  // Флаги, чтобы знать, были ли уже вызваны запросы
  const [loadedYesterday, setLoadedYesterday] = useState(false);
  const [loadedLastWeek, setLoadedLastWeek] = useState(false);
  const [loadedLastMonth, setLoadedLastMonth] = useState(false);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);

    // Загружаем данные при первом входе в вкладку
    if (newValue === 2 && !loadedYesterday) {
      triggerYesterday(null);
      setLoadedYesterday(true);
    } else if (newValue === 3 && !loadedLastWeek) {
      triggerLastWeek(null);
      setLoadedLastWeek(true);
    } else if (newValue === 4 && !loadedLastMonth) {
      triggerLastMonth(null);
      setLoadedLastMonth(true);
    }
  };

  useEffect(() => {
    console.log(lastMonthPlannerList);
  }, [lastMonthPlannerList]);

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

  const CenteredCircularProgressBox = styled(Box)(() => ({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  }));

  interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
  }

  return (
    <Box>
      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', display: 'flex' }}>
          <Tabs value={value} onChange={handleChange} aria-label="tabs">
            <Tab label="Показать данные за:" disabled />
            <Tab label="Сегодня" />
            <Tab label="Вчера" />
            <Tab label="Неделя" />
            <Tab label="Месяц" />
          </Tabs>
        </Box>

        {/* Таб: Сегодня */}
        <CustomTabPanel value={value} index={1}>
          {isLoadingToday && (
            <CenteredCircularProgressBox>
              <CircularProgress />
            </CenteredCircularProgressBox>
          )}
          {!isLoadingToday && todayPlannerList.length === 0 && (
            <Typography variant="h3" className="admin-home_header">
              Сегодня нет выполненых работ
            </Typography>
          )}
          {todayPlannerList.length >= 1 && <AdminsWorkList header={'Сделано сегодня'} planner={todayPlannerList} />}
        </CustomTabPanel>

        {/* Таб: Вчера */}
        <CustomTabPanel value={value} index={2}>
          {isLoadingYesterday && (
            <CenteredCircularProgressBox>
              <CircularProgress />
            </CenteredCircularProgressBox>
          )}
          {loadedYesterday && !isLoadingYesterday && yesterdayPlannerList.length === 0 && (
            <Typography variant="h3" className="admin-home_header">
              За вчерашний день нет выполненых работ
            </Typography>
          )}
          {loadedYesterday && yesterdayPlannerList.length >= 1 && (
            <AdminsWorkList header={'Сделано вчера'} planner={yesterdayPlannerList} />
          )}
        </CustomTabPanel>

        {/* Таб: Неделя */}
        <CustomTabPanel value={value} index={3}>
          {isLoadingLastWeek && (
            <CenteredCircularProgressBox>
              <CircularProgress />
            </CenteredCircularProgressBox>
          )}
          {loadedLastWeek && !isLoadingLastWeek && lastWeekPlannerList.length === 0 && (
            <Typography variant="h3" className="admin-home_header">
              За последнюю неделю нет выполненых работ
            </Typography>
          )}
          {loadedLastWeek && lastWeekPlannerList.length >= 1 && (
            <AdminsWorkList header={'Сделано за неделю'} planner={lastWeekPlannerList} />
          )}
        </CustomTabPanel>

        {/* Таб: Месяц */}
        <CustomTabPanel value={value} index={4}>
          {isLoadingLastMonth && (
            <CenteredCircularProgressBox>
              <CircularProgress />
            </CenteredCircularProgressBox>
          )}
          {loadedLastMonth && !isLoadingLastMonth && lastMonthPlannerList.length === 0 && (
            <Typography variant="h3" className="admin-home_header">
              За последний месяц нет выполненых работ
            </Typography>
          )}
          {loadedLastMonth && lastMonthPlannerList.length >= 1 && (
            <AdminsWorkList header={'Сделано за месяц'} planner={lastMonthPlannerList} />
          )}
        </CustomTabPanel>
      </Box>
    </Box>
  );
}
