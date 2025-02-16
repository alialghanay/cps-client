import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";
const authUrl = `${process.env.NEXT_PUBLIC_API_URL}/auth/login/`;
export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: {
          label: "اسم المستخدم",
          type: "text",
          placeholder: "ادخل اسم المستخدم",
        },
        password: { label: "كلمة المرور", type: "password" },
      },
      async authorize(credentials) {
        try {
          const body = new URLSearchParams();
          body.append("username", credentials?.username || "");
          body.append("password", credentials?.password || "");
          const response = axios.post(authUrl, body.toString(), {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          });
          const user = (await response).data;
          if ((await response).status !== 200 && user) {
            throw Error(`${(await response).status}`);
          }
          return user;
        } catch (err: any) {
          throw Error(err?.response?.data?.detail || "حدث خطأ ما");
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60,
    updateAge: 24 * 60 * 60,
  },
  pages: {
    signIn: "/auth/login",
    signOut: "/auth/login",
    error: "/auth/error",
  },

  debug: process.env.NODE_ENV === "development",

  jwt: {
    secret: process.env.NEXTAUTH_SECRET,
  },

  callbacks: {
    async jwt({ token, user }) {
      return { ...token, ...user };
    },
    async session({ session, token }) {
      session.user = token as any;
      return session;
    },
    async signIn({ user }) {
      if (user) {
        return true;
      }
      return false;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};
