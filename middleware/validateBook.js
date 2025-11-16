const validateBook = (req, res, next) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Title dan author wajib diisi'
    });
  }

  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Title harus berupa string yang tidak kosong'
    });
  }

  if (typeof author !== 'string' || author.trim() === '') {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Author harus berupa string yang tidak kosong'
    });
  }

  next();
};

module.exports = validateBook;
