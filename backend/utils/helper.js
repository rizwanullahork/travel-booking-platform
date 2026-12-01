import mongoose from 'mongoose';
import generateToken from './generateToken.js';

export const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const formatAuthUser = (user) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin,
    token: generateToken(user._id),
});
