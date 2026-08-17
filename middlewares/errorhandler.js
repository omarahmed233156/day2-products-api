exports.notFound = (req, res) => {
  res.status(404).json({
    status: "fail",
    message: `Route ${req.originalUrl} not found`
  });
};

exports.errorHandler = (err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    status: "error",
    message: "Something went wrong"
  });
};