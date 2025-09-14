const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Review = require('../models/Review');
const Movie = require('../models/Movie');

// GET all reviews for a movie
router.get('/:movieId', async (req, res) => {
  try {
    const reviews = await Review.find({ movieId: req.params.movieId })
      .populate('userId', 'username');
    res.json({ reviews });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// POST a review for a movie
router.post('/:movieId', async (req, res) => {
  const { userId, rating, reviewText } = req.body;

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(400).json({ msg: 'Invalid userId' });
  }

  try {
    const review = new Review({
      userId,
      movieId: req.params.movieId,
      rating,
      reviewText
    });

    await review.save();
    await review.populate('userId', 'username');

    // Update movie average rating
    const movieReviews = await Review.find({ movieId: req.params.movieId });
    const avgRating =
      movieReviews.reduce((sum, r) => sum + r.rating, 0) / movieReviews.length;

    await Movie.findByIdAndUpdate(req.params.movieId, { averageRating: avgRating });

    res.json({ review });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
