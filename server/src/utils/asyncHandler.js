// Wraps async controllers so any thrown error / rejected promise
// is forwarded to next(err) -> errorHandler, instead of needing
// try/catch in every single controller function.
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

export default asyncHandler;
