using RSM from '../db/ARBDR';
service RiskManagement{
    entity HazardLibraryDetails as select from RSM.DIR.HAZARDLIBRARYDETAILS;
}
