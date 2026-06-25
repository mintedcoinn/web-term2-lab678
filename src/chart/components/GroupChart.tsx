import { BarChart } from '@mui/x-charts/BarChart';
import Container from '@mui/material/Container';
import { tGroup } from '../groupdata';
import * as React from 'react';
import SettingChart from './SettingsChart';
import { LineChart } from '@mui/x-charts/LineChart';

type GroupProps = {
    data: tGroup;
};
function GroupChart({ data }: GroupProps) {
    const [series, setSeries] = React.useState({
        'Максимальная высота': true,
        'Средняя высота': false,
        'Минимальная высота': false,
    });
    const [isBar, setIsBar] = React.useState(true);
    const ChartComponent = isBar ? BarChart : LineChart;
    const showBarLabels = Object.values(series).filter(Boolean).length === 1;

    let seriesY = Object.entries(series)
        .filter(item => item[1])
        .map(item => ({
            dataKey: item[0],
            label: item[0],
            barLabel: showBarLabels ? ("value" as const) : undefined,
        }));


    const chartSetting = {
        yAxis: [{ label: 'Высота (м)' }],
        height: 400,
    };

    return (
        <Container maxWidth="lg">
            <SettingChart series={series} setSeries={setSeries} isBar={isBar} setIsBar={setIsBar} />
            <ChartComponent
                dataset={data}
                xAxis={[{ scaleType: 'band', dataKey: 'Группа' }]}
                series={seriesY}
                slotProps={{
                    legend: {
                        position: { vertical: 'bottom', horizontal: 'center' },
                    },
                }}
                {...chartSetting}
            />

        </Container>
    )
}
export default GroupChart;