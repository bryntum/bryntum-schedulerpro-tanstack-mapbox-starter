import { forwardRef } from 'react';
import { BryntumScheduler } from '@bryntum/scheduler-react-enterprise';
import { schedulerproProps } from '@/schedulerProConfig';

const SchedulerPro = forwardRef<BryntumScheduler, any>((props, ref) => {
    return <BryntumScheduler ref={ref} {...schedulerproProps} {...props} />;
});

SchedulerPro.displayName = 'SchedulerPro';

export default SchedulerPro;
