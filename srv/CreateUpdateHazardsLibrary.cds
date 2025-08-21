using RSM from '../db/ARBDR';
service RiskManagement{
    entity HazardLibraryDetails as select from RSM.DIR.HAZARDLIBRARYDETAILS;

    action createUpdateHazardsLibrary(D4OXYPALUYAIDNSO:String) returns String;
    
}
