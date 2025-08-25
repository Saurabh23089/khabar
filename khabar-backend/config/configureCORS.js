const myconstant = require('./constant');

function configureCORS() {


    const allowedOrigins = [
        myconstant.LOCAL_SERVER_URL1,
        myconstant.LOCAL_SERVER_URL2
    ]

    return {
        origin: (origin, callback) => {
            if (allowedOrigins.includes(origin) || !origin) {
                return callback(null, true)
            }
            else {
                callback(new Error('Not Allowed by CORS!'))
            }
        },
        credentials: true,
        method: ["POST", "GET", "DELETE", "PATCH"]
    }
}

module.exports = {configureCORS}
