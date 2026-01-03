const { Strategy, ExtractJwt } = require("passport-jwt");
const User = require("../models/User");
const Doctor = require("../models/Doctor");

const options = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET,
};

module.exports = (passport) => {
  passport.use(
    new Strategy(options, async (jwt_payload, done) => {
      try {
        let account; 
        if (jwt_payload.type === "doctor") {
          account = await Doctor.findById(jwt_payload.id);
        } else {
          account = await User.findById(jwt_payload.id);
        }

        if (account) {
          return done(null, account);
        } else {
          return done(null, false);
        }
      } catch (err) {
        return done(err, false);
      }
    })
  );
};
