import Decision from '../models/Decision.js';

export const getSummary = async (req, res, next) => {
  try {
    const decisions = await Decision.find({
      userId: req.user._id,
      resultStatus: { $in: ['correct', 'incorrect', 'partial'] },
    });

    const totalReviewed = decisions.length;
    const correctCount = decisions.filter((d) => d.resultStatus === 'correct').length;
    const accuracy = totalReviewed > 0 ? (correctCount / totalReviewed) * 100 : 0;
    const avgConfidence =
      totalReviewed > 0
        ? decisions.reduce((sum, d) => sum + d.confidence, 0) / totalReviewed
        : 0;
    const calibrationGap = avgConfidence - accuracy;

    res.json({
      totalDecisions: await Decision.countDocuments({ userId: req.user._id }),
      totalReviewed,
      correctCount,
      accuracy: Math.round(accuracy * 10) / 10,
      avgConfidence: Math.round(avgConfidence * 10) / 10,
      calibrationGap: Math.round(calibrationGap * 10) / 10,
      calibrationStatus:
        Math.abs(calibrationGap) < 5
          ? 'well-calibrated'
          : calibrationGap > 0
            ? 'overconfident'
            : 'underconfident',
    });
  } catch (error) {
    next(error);
  }
};

export const getTrends = async (req, res, next) => {
  try {
    const decisions = await Decision.find({
      userId: req.user._id,
      resultStatus: { $in: ['correct', 'incorrect', 'partial'] },
    });

    const monthlyData = {};
    decisions.forEach((d) => {
      const month = d.updatedAt.toISOString().slice(0, 7);
      if (!monthlyData[month]) {
        monthlyData[month] = { total: 0, correct: 0, avgConfidence: 0, confSum: 0 };
      }
      monthlyData[month].total++;
      if (d.resultStatus === 'correct') monthlyData[month].correct++;
      monthlyData[month].confSum += d.confidence;
    });

    const trends = Object.entries(monthlyData)
      .map(([month, data]) => ({
        month,
        accuracy: data.total > 0 ? (data.correct / data.total) * 100 : 0,
        avgConfidence: data.total > 0 ? data.confSum / data.total : 0,
        total: data.total,
      }))
      .sort((a, b) => a.month.localeCompare(b.month));

    res.json(trends);
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const decisions = await Decision.find({
      userId: req.user._id,
      resultStatus: { $in: ['correct', 'incorrect', 'partial'] },
    });

    const categoryData = {};
    decisions.forEach((d) => {
      const cat = d.category || 'other';
      if (!categoryData[cat]) {
        categoryData[cat] = { total: 0, correct: 0 };
      }
      categoryData[cat].total++;
      if (d.resultStatus === 'correct') categoryData[cat].correct++;
    });

    const categories = Object.entries(categoryData).map(([category, data]) => ({
      category,
      accuracy: data.total > 0 ? (data.correct / data.total) * 100 : 0,
      total: data.total,
    }));

    res.json(categories);
  } catch (error) {
    next(error);
  }
};
