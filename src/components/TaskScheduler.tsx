import { forwardRef } from 'react';
import { BryntumScheduler } from '@bryntum/scheduler-react-enterprise';
import { schedulerProps } from '@/schedulerConfig';

const TaskScheduler = forwardRef<BryntumScheduler, any>((props, ref) => {
    return <BryntumScheduler ref={ref} {...schedulerProps} {...props} />;
});

TaskScheduler.displayName = 'TaskScheduler';

export default TaskScheduler;
