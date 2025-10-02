const notFound = (req, res, next) => {
    console.log(res.statusCode);
    
    const error = new Error(`Not Found -${req.originalUrl}`);
    next(error);
}

const errorhandler = (err, req, res, next) => {
    console.log(err);
    
    let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    let message = err.message;

    if(err.name ==='CastError'){
        message = 'Resource not Found';
        statusCode = 404;
    }
    res.status(statusCode).json({
        message
    })
}
export { notFound, errorhandler };