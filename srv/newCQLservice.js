import cds from '@sap/cds'

const { worker } = cds.entities("india.db.master");

export const NewCQLService = function (srv) {
    //read data from worker table
    srv.on("READ", "readWorker", async (req, res) => {
        var result = [];
        result = await cds.tx(req).run(SELECT.from(worker).where({ "firstName": "Saurabh" }))
        return result
    }),
        //insert data in table 
        srv.on("CREATE", 'insertWorker', async (req, res) => {
            try {
                // Running the transaction to insert data
                let result = await cds.tx(req).run([
                    INSERT.into(worker).entries([req.data])
                ]);

                return result[0];
            } catch (err) {
                req.error(500, "Error occurred: " + err.toString());
            }

        })

    //updating worker
    srv.on("UPDATE", "updateWorker", async (req, res) => {
        try {
            let returnData = await cds.tx(req).run([
                UPDATE(worker).set({
                    firstName: req.data.firstName
                }).where({ ID: req.data.ID }),
                UPDATE(worker).set({
                    lastName: req.data.lastName
                }).where({ ID: req.data.ID }),
            ])
            return returnData[0];
        }
        catch (err) {
            req.error(500, "Error Occured: " + err.toString())

        }
    }),

    //deleting 

    srv.on("DELETE","deleteWorker",async(req,res)=>{
        try{
            let result = await cds.tx(req).run([
                DELETE.from(worker).where(req.data)
            ])
            return result; 
        }
        catch(err){
            req.error(500,"Error Occured while deleting: "+err.toString())
        }
    })
}