import jwt from 'jsonwebtoken';
import User from '../api/users/userModel';

const authenticate = async (request, response, next) => {
    try { 
        const authHeader = request.headers.authorization;
        if (!authHeader) throw new Error('No authorization header');

        const token = authHeader.split(" ")[1];
        if (!token) throw new Error('Bearer token not found');

        const decoded = await jwt.verify(token, process.env.SECRET); 
        console.log(decoded);

        // Assuming decoded contains a username field
        const user = await User.findByUserName(decoded.username); 
        if (!user) {
            throw new Error('User not found');
        }
        // Optionally attach the user to the request for further use
        request.user = user; 
        next();
    } catch(err) {
        next(new Error(`Verification Failed: ${err.message}`));
    }
};

// Attaches request.user when a valid token is present, otherwise continues as guest
const optionalAuth = async (request, response, next) => {
    try {
        const authHeader = request.headers.authorization;
        if (!authHeader) return next();

        const token = authHeader.split(" ")[1];
        if (!token) return next();

        const decoded = await jwt.verify(token, process.env.SECRET);
        const user = await User.findByUserName(decoded.username);
        if (user) {
            request.user = user;
        }
        next();
    } catch (err) {
        // Invalid or expired token so treat the request as a guest one
        next();
    }
};

export { optionalAuth };
export default authenticate;
