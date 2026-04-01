

import express from 'express'
import { resetPassword, sendResetOtp } from '../Controllers/passwordCntroller.js';

export const passwordRouter= express.Router();


passwordRouter.post('/send-reset-otp',sendResetOtp)
passwordRouter.post('/reset-password',resetPassword)
