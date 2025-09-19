export interface BusType{
    BusId:string;
    BusType:string;
    Date:string;
}
export interface company{
CompanyId:string;
CompaniesName:string;
Date:string;
}
export interface Route{
    RestrictsId:string;
    BusRestrict:string;
    Date:string;
}
export interface Bus{
    BusId:string;
    BusName:string;
    BusType:string;
    ActiveBuss:boolean;
    Capacity:number;
    Restrict:boolean;
    Driver:string;
    BussCategories:string;
    DriveAssistant:string;
}