using {
    india.db.master,
    india.db.transaction,
    india.db.BP_AD
} from '../db/datamodel';

service catalogservice @(path: 'CatalogService') {@requires: 'authenticated-user'

    entity businesspartner as projection on master.businesspartner;

    annotate catalogservice.businesspartner with @(Capabilities: {
        InsertRestrictions: {Insertable: false},
        DeleteRestrictions: {Deletable: false},
        UpdateRestrictions: {Updatable: false},
    });

    entity address         as projection on master.address;
    entity purchaseorder   as projection on transaction.purchaseorder;
    entity poitems         as projection on transaction.poitems;
    entity product         as projection on master.product;

    entity worker @(restrict: [
        {
            grant: ['READ'],
            to   : 'Viewer',
            where: 'Gender=$user.Gender'
        },
        {
            grant: ['READ','WRITE'],
            to   : 'Admin',
        }
    ])                     as projection on master.worker;

}


@impl: './incrementLogic.js'
service increment {
    entity Worker as projection on master.worker;
    action hike(ID: UUID)
}

@impl: './highSal.js'
service highsal {
    entity Workers as projection on master.worker;
    function getHighestSalary() returns Decimal(15, 2)
}

//exposing calculation view
service CalviewService @(path: 'CalviewService') {
    entity BP_CV as projection on BP_AD;
 
}
