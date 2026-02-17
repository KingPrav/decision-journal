import Decision from '../models/Decision.js';

export const createDecision = async (req, res, next) => {
  try {
    const decision = await Decision.create({
      ...req.body,
      userId: req.user._id,
    });
    res.status(201).json(decision);
  } catch (error) {
    next(error);
  }
};

export const getDecisions = async (req, res, next) => {
  try {
    const { category, resultStatus } = req.query;
    const filter = { userId: req.user._id };

    if (category) filter.category = category;
    if (resultStatus) filter.resultStatus = resultStatus;

    const decisions = await Decision.find(filter).sort({ createdAt: -1 });
    res.json(decisions);
  } catch (error) {
    next(error);
  }
};

export const getDecisionById = async (req, res, next) => {
  try {
    const decision = await Decision.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!decision) {
      return res.status(404).json({ message: 'Decision not found' });
    }

    res.json(decision);
  } catch (error) {
    next(error);
  }
};

export const updateDecision = async (req, res, next) => {
  try {
    const decision = await Decision.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!decision) {
      return res.status(404).json({ message: 'Decision not found' });
    }

    res.json(decision);
  } catch (error) {
    next(error);
  }
};

export const deleteDecision = async (req, res, next) => {
  try {
    const decision = await Decision.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!decision) {
      return res.status(404).json({ message: 'Decision not found' });
    }

    res.json({ message: 'Decision deleted' });
  } catch (error) {
    next(error);
  }
};

export const reviewDecision = async (req, res, next) => {
  try {
    const { actualOutcome, resultStatus, reflection } = req.body;

    const decision = await Decision.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { actualOutcome, resultStatus, reflection },
      { new: true, runValidators: true }
    );

    if (!decision) {
      return res.status(404).json({ message: 'Decision not found' });
    }

    res.json(decision);
  } catch (error) {
    next(error);
  }
};
