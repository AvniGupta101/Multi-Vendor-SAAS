//Register a new User
import {NextFunction,Request,Response}from "express";
import { checkOtpRestrictions, validateRegistrationData } from "../utils/auth.helper";
import prisma from "../../../packages/error handler/libs/prisma";
import { ValidationError } from "../../../packages/error handler";
export const useRegistration =async(req:Request,res:Response,next:NextFunction)=>{
validateRegistrationData(req.body,"user");
const {name,email}=req.body;
const exitingUser=await prisma.users.findUnique({where:email});
if(exitingUser){
    return next(new ValidationError("User already exists with this email!"));
};
await checkOtpRestrictions(email,next)}