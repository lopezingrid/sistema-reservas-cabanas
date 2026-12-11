module.exports = function catchAsync(funcionOriginal) {
  return function (req, res, next) {
    funcionOriginal(req, res, next).catch((e) => next(e));
  };
};
