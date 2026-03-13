

export default cds.service.impl(async function(){
    const {Worker} = this.entities;
    this.on('hike',async (req)=>{
        const {ID} = req.data;
        if(!ID) {return req.reject(400,'Id is required')}
        console.log(`Received request to increse salary for worker with ID : ${ID}`);
        //start new Transaction
        const tx= cds.tx(req);
        try{
            //retrieve the current salary amount of worker
            const workers = await tx.read(Worker).where({ID:ID});
            if(!workers || workers.length===0){
                await tx.rollback();
                return req.reject(404,`Workers with ID ${ID} not found`);
            }

            const currentSalary =workers[0].salaryAmount;
            console.log(`Current salary of worker with ID ${ID} is ${currentSalary}`);
            //update operation to increment sal by 20000;
            const result = await tx.update(Worker).set({salaryAmount:currentSalary+20000}).where({ID:ID});
            if(result===0){
                await tx.rollback();
                return req.reject(500,'Failed to retrieve updaed worker');
            }
            //commit the transaction
            await tx.commit();
            console.log(`Updated worker with ID ${ID} retrieved successfully`);
            return req.reply({message:"Incremented",Worker:workers[0]});

        }
        catch(err){
            //Rollback the transaction incase of error
            console.error("Error during hike action",err);
            try{
                await tx.rollback();
                
            }catch(rollbackError){
                console.error("Rollback failed",rollbackError)
            }
            return req.reject(500,`Error:${error.message}`)

        }

    })
})