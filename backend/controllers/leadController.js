const Lead = require('../models/Lead');

// POST - Add lead (Contact form)
const addLead = async (req, res) => {
  try {
    const { name, email, company, mobile, message } = req.body;
    const lead = await Lead.create({ name, email, company, mobile, message, status: 'new' });
    res.status(201).json(lead);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET - Fetch leads (with filter & sort)
const getLeads = async (req, res) => {
  try {
    const {
      sortBy = 'createdAt',
      order = 'desc',
      email,
      search,
      page = 1,
      limit = 100
    } = req.query;

    const filter = {};
    if (email) filter.email = email;
    if (search) {
      filter.$or = [
        { name: new RegExp(search, 'i') },
        { email: new RegExp(search, 'i') },
        { company: new RegExp(search, 'i') },
        { mobile: new RegExp(search, 'i') },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Lead.find(filter)
        .sort({ [sortBy]: order === 'desc' ? -1 : 1 })
        .skip(skip)
        .limit(Number(limit)),
      Lead.countDocuments(filter)
    ]);

    res.json({
      leads: items,
      pagination: {
        totalLeads: total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)) || 1,
        hasNext: skip + Number(limit) < total,
        hasPrev: Number(page) > 1
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE - Remove lead
const deleteLead = async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ message: 'Lead deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { addLead, getLeads, deleteLead };
