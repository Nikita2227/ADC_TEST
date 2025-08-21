const cds =require('@sap/cds');
let tx;
module.exports = cds.service.impl(function(){

    function setValue(val) {
        return val !== undefined ? val : null;
    }


    this.on("createUpdateHazardsLibrary",async(req) => {
        try{
        let result, returnObj, oInput,payload,OHZLID,OHZDID;
        payload = req.data;
        oInput = JSON.parse(payload.D4OXYPALUYAIDNSO);

        //console.log(oInput);
        const oHazardsLibraryDetails  = oInput.HazardsLibrary;
        const aHazardsDetails         = oInput.HazardsLibrary.HazardsDetails;
        tx = cds.transaction(req);
            result = await tx.run(`CALL "prCreateUpdateHazardLibraryDetails"(?,?,?,?,?)`,
                setValue(oHazardsLibraryDetails.HZLID),                                      //Unique ID
                setValue(oHazardsLibraryDetails.ISAVE),                                      // Save flag
                setValue(oHazardsLibraryDetails.SUBDT),                                      // Browser Submitted Date
                setValue(oHazardsLibraryDetails.SUBTM)                                       // Browser Submitted Time
                        
            );
            OHZLID = result.OHZLID
            //console.log(result);
            
            //query to fetch hazard category count
            // var query2 = ' SELECT COUNT(T.HZCAT) AS CATEGORYCONT,T.HZCAT AS CATEGORY FROM "ARBDR"."RSM_T_HZLDT" T  '+
            //              ' LEFT JOIN "ARBDR"."RSM_T_HZLIB" T1 ON T.HZLID = T1.HZLID AND T1.ISDEL = \'0\' AND T1.ISAVE = \'0\'  '+
            //              ' WHERE T.HZCAT = ? AND T1.HZSTS != 439 AND T.ISDEL=\'0\' GROUP BY T.HZCAT  ';
            // var pstmt2 = conn.prepareStatement(query2);
            // pstmt2.setSmallInt(1,aHazardsDetails[0].HZCAT);
            // var rs2 = pstmt2.executeQuery();
            // if(rs2.next()){
            //   CATEGORYCONT         = rs2.getInteger(1);
            //   CATEGORY             = rs2.getInteger(2);
            // } 
            // for(i = 0; i < aHazardsDetails.length; i++){ 
            // result1 = await tx.run(`CALL prCreateUpdateHazardLibraryDescription(?,?,?,?,?,?)`,[
            //     setValue(aHazardsDetails[i].HZDID),                               // Unique Id
            //     setValue(OHZLID.toString()),                                                 // Hazard Library Id 
            //     setValue(aHazardsDetails[i].HZCAT) ,                              // Hazard Category
            //     setValue(aHazardsDetails[i].LIKHD),                               // Likelihood
            //     setValue(aHazardsDetails[i].SEVTY) ,                              // Severity
            //     setValue(aHazardsDetails[i].RSKLV)                                // Risk Level
            // ]);
            // OHZDID = result.OHZDID

        // }
          
        returnObj = {
            "Message": "Success"
        }
        return returnObj;
    }
    catch(error){
        if(tx){
            await tx.rollback();
        }
        return req.error({
            code: 500,
            message: error.toString()
        });
    }
    });
});
