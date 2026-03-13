
export default srv=>{
    srv.on('getHighestSalary',async()=>{
        try{
            const {worker} =cds.entities('india.db.master');
            //Fetch the worker with highest salary 
            const highestSalaryWorker = await cds.run(SELECT.one `salaryAmount as highestSalary`
                .from(worker)
                .orderBy `salaryAmount DESC`);
            if(highestSalaryWorker){
                return highestSalaryWorker.highestSalary;
            }
            else{
                return null
            }
        }
        catch(error){
            console.error("Error in fetching highest salary ",error);
            return null
        }
    })
}