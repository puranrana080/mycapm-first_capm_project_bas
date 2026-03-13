namespace india.customAspect;

type Gender :String(1) enum{
    male='M';
    female= 'F';
    other='O';
    noDisclosure='N'

};

type phoneNumber :String(30) @assert.format : '^\+(\d{1,4})\s(\d{1,5})\s(\d{1,5})\s(\d{1,5})$';

type Email :String(255) @assert.format: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$';


type AmountType:Decimal(15,2);
aspect Amount {
    CURRENCY_CODE : String(4);
    GROSS_AMOUNT : AmountType;
    NET_AMOUNT : AmountType;
    TAX_AMOUNT : AmountType
}