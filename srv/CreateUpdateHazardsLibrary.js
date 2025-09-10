const cds =require('@sap/cds');
let tx;
// Import setValue from common.js
const  setValue  =require('./common');

module.exports = cds.service.impl(function(){
    
    this.on("createUpdateHazardsLibrary",async(req) => {
        try{
        let result, returnObj, oInput,payload,OHZLID,OHZDID,result1,result2,result3,i,j,k;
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

            for( i = 0; i < aHazardsDetails.length; i++){ 
            result1 = await tx.run(`CALL "prCreateUpdateHazardLibraryDescription"(?,?,?,?,?,?,?)`,[
                setValue(aHazardsDetails[i].HZDID),                               // Unique Id
                setValue(OHZLID),                                                 // Hazard Library Id 
                setValue(aHazardsDetails[i].HZCAT),                               // Hazard Category
                setValue(aHazardsDetails[i].LIKHD),                               // Likelihood
                setValue(aHazardsDetails[i].SEVTY),                               // Severity
                setValue(aHazardsDetails[i].RSKLV)                                // Risk Level
            ]);
            OHZDID = result1.OHZDID

            
            // let aFundamentalPreventionControl  = [];       // Fundamental Prevention Control
		    // let aFundamentalMitigationControl  = [];       // Fundamental Mitigation Control
             
            const  aFundamentalPreventionControl   = oInput.HazardsLibrary.HazardsDetails[i].FundamentalPreventionControl || [];
            for( j=0;j<aFundamentalPreventionControl.length;j++){
                result2 = await tx.run(`CALL "prCreateUpdateHazardLibFundaPreventionControl"(?,?,?,?)`,[
                setValue(aFundamentalPreventionControl[j].FPCID),                   // Unique Id
                setValue(OHZLID),                                                   // Hazard Library unique Id
                setValue(OHZDID),                                                   // Hazard details unique Id
                setValue(aFundamentalPreventionControl[j].FPCMS)                    // The Fundamental Prevention Control Measures
                ]);
            }
            

            const  aFundamentalMitigationControl   = oInput.HazardsLibrary.HazardsDetails[i].FundamentalMitigationControl || [];
            for( k=0;k<aFundamentalMitigationControl.length;k++){
                result3 = await tx.run(`CALL "prCreateUpdateHazardLibFundaMitigationControl"(?,?,?,?)`,[
                setValue(aFundamentalMitigationControl[k].FMCID),                   // Unique Id
                setValue(OHZLID),                                                   // Hazard Library unique Id
                setValue(OHZDID),                                                   // Hazard details unique Id
                setValue(aFundamentalMitigationControl[k].FMCMS)                    // The Fundamental Prevention Control Measures
                ]);
            }
            
        } 
          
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
