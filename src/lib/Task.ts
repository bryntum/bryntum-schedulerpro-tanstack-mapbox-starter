import { EventModel } from '@bryntum/scheduler-enterprise';
import type Address from './Address';

export default class Task extends EventModel {
    declare address: Address;
    declare marker: mapboxgl.Marker;
    declare duration: number;

    static get fields() {
        return [
            { name : 'address', type : 'object' },
            // in this demo, default duration for tasks will be 1 hour (instead of days)
            { name : 'duration', type : 'number', defaultValue : 1 },
            { name : 'durationUnit', defaultValue : 'h' }
        ];
    }

    get shortAddress() {
        return (this.address?.display_name || '').split(',')[0];
    }
}
