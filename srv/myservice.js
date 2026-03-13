const mysrv = function (srv) {
    srv.on('myFunc', (req, res) => {
        return "Welcome " + req.data.msg;
    }
    ),
        srv.on('sayMyName', (req, res) => {
            return "My Name is Puran";
        })

}

export default mysrv;