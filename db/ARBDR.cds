namespace RSM;
context DIR{
    @cds.persistence.exists
    entity HAZARDLIBRARYDETAILS(){
        key HZDID : Integer;
        HZLID : Integer;
        HZCAT : Integer;
        LIKHD : Integer;
        SEVTY : Integer;
        RSKLV : String(30);  
    }
}
