import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import User from "@models/user";
import { connectToDB } from "@utils/database";
console.log(process.env.GOOGLE_ID);
const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async session({ session }) {
      const sessionUser = await User.findOne({ email: session.user.email });

      session.user.id = sessionUser._id.toString();
      return session;
    },

    async signIn({ profile }) {
      try {
        await connectToDB();
        //Two checks to be performed are:
        //1. Check if the user already exists in the database
        const userExists = await User.findOne({ email: profile.email });
        console.log("Profile:", profile.email);
        

        //2. If the user does not exist, create a new user and save to
        // the database
        if (!userExists) {
          await User.create({
            email: profile.email,
            username: profile.name.replace(" ", "").toLowerCase(),
            image: profile.image,
          });
        }

        return true;
      } catch (error) {
        console.log(error);
        console.log("SignIn error:", error);
        return true;
      }
    },
  },
});

export { handler as GET, handler as POST };
