
import express from 'express'
import { protectUser } from '../middleware/userAuth.js';
import { getUserData, isAuthenticated } from '../Controllers/userController.js';

 export const  userDataRouter=express.Router();

 userDataRouter.get('/is-Authenticated',protectUser,isAuthenticated);
 userDataRouter.get('/get-userData',protectUser,getUserData);



