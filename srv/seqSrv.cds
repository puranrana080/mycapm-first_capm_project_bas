using {india.db.master} from '../db/datamodel';

service Sequencesrv {
    entity EVENTS as projection on master.EVENTS;
}