using { india.db as db}from '../db/externalApiDatamodel';

service ExternalApiService {
    entity ExternalData as projection on db.ExternalData;
}