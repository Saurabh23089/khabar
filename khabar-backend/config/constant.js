class Constants {
    constructor() {
        (this.LOCAL_SERVER_URL1 = process.env.LOCAL_SERVER_URL1),
            (this.LOCAL_SERVER_URL2 = process.env.LOCAL_SERVER_URL2)
        this.BAD_REQUEST = 400;
        this.DATA_CREATE_CODE = 201;
        this.ERR_CODE = 500;
        this.SUCCESS_CODE = 200;
        this.INTERNAL_SERVER_ERROR = 'INTERNAL SERVER ERROR'
        this.INPUTMISSING = "REQUIRED INPUTS ARE MISSING";
        this.NOARTICLEFOUND = 'NO ARTICLES FOUND'
        this.SUCCESSCREATE = 'Articles added successfully'
        this.FOUND = "Data found";
        this.DATALIMIT = 12;
        this.APIKEYNOTFOUND = 'Api Key Not Found';

    }
}

module.exports = new Constants();