import { useState } from 'react';
import {
  Box,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  styled,
  Tab,
  Tabs,
  Typography,
} from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

import {
  useLazyGetLastMonthPlannerQuery,
  useLazyGetLastWeekPlannerQuery,
  useGetTodayPlannerQuery,
  useLazyGetYesterdayPlannerQuery,
} from '@/features/planner/plannerSlice';
import './AdminHomePage.css';
import AdminsWorkList from '@/components/AdminsWorkList/AdminsWorkList';

export function AdminHomePage() {
  const [value, setValue] = useState(1);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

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

  const handleLoadData = (value: number) => {
    if (value === 2 && !loadedYesterday) {
      triggerYesterday(null);
      setLoadedYesterday(true);
    } else if (value === 3 && !loadedLastWeek) {
      triggerLastWeek(null);
      setLoadedLastWeek(true);
    } else if (value === 4 && !loadedLastMonth) {
      triggerLastMonth(null);
      setLoadedLastMonth(true);
    }
  };

  const handleTabsChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    //Для загрузки данных при первом входе
    handleLoadData(newValue);
  };

  const handleSelectChange = (event: SelectChangeEvent<number>) => {
    const newValue = event.target.value as number;
    setValue(newValue);
    //Для загрузки данных при первом входе
    handleLoadData(newValue);
  };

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
        {isMobile ? (
          // Мобильная версия — select
          <FormControl fullWidth>
            <InputLabel id="select-label">Показать за</InputLabel>
            <Select labelId="select-label" value={value} label="Показать за" onChange={handleSelectChange}>
              <MenuItem value={1}>Сегодня</MenuItem>
              <MenuItem value={2}>Вчера</MenuItem>
              <MenuItem value={3}>Неделя</MenuItem>
              <MenuItem value={4}>Месяц</MenuItem>
            </Select>
          </FormControl>
        ) : (
          // Десктоп — табы
          <Box sx={{ borderBottom: 1, borderColor: 'divider', display: 'flex' }}>
            <Tabs value={value} onChange={handleTabsChange} aria-label="tabs">
              <Tab label="Показать данные за:" disabled />
              <Tab label="Сегодня" value={1} />
              <Tab label="Вчера" value={2} />
              <Tab label="Неделя" value={3} />
              <Tab label="Месяц" value={4} />
            </Tabs>
          </Box>
        )}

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
            <AdminsWorkList header={'Сделано за последние 14 дней'} planner={lastWeekPlannerList} />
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
            <AdminsWorkList header={'Сделано за последние 30 дней'} planner={lastMonthPlannerList} />
          )}
        </CustomTabPanel>
      </Box>
    </Box>
  );
}
