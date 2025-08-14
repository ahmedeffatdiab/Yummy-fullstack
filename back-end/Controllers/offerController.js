const Offer = require('../Models/offerModel');
const mongoose=require("mongoose")
const stripe=require("stripe")(process.env.STRIPE_SECRET_KEY);
const UserModel=require("../Models/userModel");
const jwt = require('jsonwebtoken');
const getAllOffers=async(req,res,next)=>{
  try {
    const offers = await Offer.find();
    return res.status(200).json(offers);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch offers' });
  }
}
const createOffer=async (req, res) => {
   try {
    const { duration, price, discount, description } = req.body;

    if (!duration || !price || !discount || !description) {
      return res.status(400).json({
        success: false,
        message: 'All fields (duration, price, discount, description) are required.'
      });
    }

    if (typeof duration !== 'string') {
      return res.status(400).json({ success: false, message: 'Duration must be a string.' });
    }

    if (typeof price !== 'number') {
      return res.status(400).json({ success: false, message: 'Price must be a number.' });
    }

    if (typeof discount !== 'string') {
      return res.status(400).json({ success: false, message: 'Discount must be a string.' });
    }

    if (typeof description !== 'string') {
      return res.status(400).json({ success: false, message: 'Description must be a string.' });
    }

    const newOffer = await Offer.create({ duration, price, discount, description });

    res.status(201).json({
      success: true,
      message: "Offer created successfully.",
      offer: newOffer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while creating offer.',
      error: error.message
    });
  }
};
const updateOffer=async (req, res) => {
   try {
    const offerId = req.params.id;
    const { duration, price, discount, description } = req.body;
    if (!duration && !price && !discount && !description) {
      return res.status(400).json({
        success: false,
        message: 'At least one field (duration, price, discount, description) must be provided for update.'
      });
    }
    if (duration && typeof duration !== 'string') {
      return res.status(400).json({ success: false, message: 'Duration must be a string.' });
    }

    if (price && typeof price !== 'number') {
      return res.status(400).json({ success: false, message: 'Price must be a number.' });
    }

    if (discount && typeof discount !== 'string') {
      return res.status(400).json({ success: false, message: 'Discount must be a string.' });
    }

    if (description && typeof description !== 'string') {
      return res.status(400).json({ success: false, message: 'Description must be a string.' });
    }
    const updatedOffer = await Offer.findByIdAndUpdate(
      offerId,
      { duration, price, discount, description },
      { new: true, runValidators: true }
    );

    if (!updatedOffer) {
      return res.status(404).json({
        success: false,
        message: 'Offer not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: "Offer updated successfully.",
      offer: updatedOffer
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while updating offer.',
      error: error.message
    });
  }
};
const deleteOffer=async (req, res) => {
   try {
    const offerId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(offerId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid offer ID format.'
      });
    }
    const existingOffer = await Offer.findById(offerId);

    if (!existingOffer) {
      return res.status(404).json({
        success: false,
        message: 'Offer not found.'
      });
    }
    await Offer.findByIdAndDelete(offerId);
    res.status(200).json({
      success: true,
      message: 'Offer deleted successfully.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while deleting offer.',
      error: error.message
    });
  }
}
const subcription=async (req, res) => {
      try {
    const { data } = req.body;
    const userId = req.user?._id;

    if (!data || !data.id || !data.price || !data.duration) {
      return res.status(400).json({ error: 'Invalid offer data' });
    }

    const lineItems = [
      {
        price_data: {
          currency: 'USD',
          product_data: {
            name: `${data.duration} Subscription`,
          },
          unit_amount: data.price * 100,
        },
        quantity: 1,
      },
    ];

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `https://yummy-fullstack-48wj.vercel.app/api/offer/saveSubscribe?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: 'https://yummy-fullstack-53zh.vercel.app/subscription',
      metadata: {
        userId: userId.toString(),
        offerId: data.id,
        offerDuration: data.duration,
      },
    });

    return res.json({ id: session.id });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
const saveSubcription=async(req,res,next)=>{
  try{
    const { session_id } = req.query;

    if (!session_id) {
      return res.status(400).json({ message: "Missing session_id in query" });
    }

    const session = await stripe.checkout.sessions.retrieve(session_id);
    const metadata = session.metadata;

    if (!metadata?.userId || !metadata?.offerId || !metadata?.offerDuration) {
      return res.status(400).json({ message: "Missing metadata from Stripe session" });
    }
      const expiresAt = new Date();
    const duration = metadata.offerDuration.toLowerCase();

    if (duration.includes("year")) {
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);
    } else if (duration.includes("month")) {
      const number = parseInt(duration) || 1; 
      expiresAt.setMonth(expiresAt.getMonth() + number);
    }

     const updatedUser =await UserModel.findByIdAndUpdate(metadata.userId, {
      subscription: {
        id: metadata.offerId,
        duration: metadata.offerDuration,
        expiresAt,
      },
    });
    const payload = {
      id: updatedUser._id,
      username: updatedUser.username,
      email: updatedUser.email,
      subscription: updatedUser.subscription,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.redirect(`https://yummy-fullstack-53zh.vercel.app/subscriptionSucess?token=${token}`);

  }catch(err){  
    res.status(500).json({ message: 'Server error while saving subscription' });
  }
}
module.exports={
    getAllOffers,
    createOffer,
    updateOffer,
    deleteOffer,
    subcription,
    saveSubcription
}