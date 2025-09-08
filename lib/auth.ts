import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials: Record<string, string> | undefined): Promise<any> {
        // Simple hardcoded authentication for demo purposes
        if (credentials?.username === 'admin' && credentials?.password === 'admin123') {
          return {
            id: '1',
            name: 'Admin User',
            email: 'admin@example.com',
            role: 'admin'
          }
        }
        return null
      }
    })
  ],
  session: {
    strategy: 'jwt'
  },
  pages: {
    signIn: '/admin/login'
  },
  callbacks: {
    async jwt({ token, user }: { token: any; user?: any }): Promise<any> {
      if (user) {
        token.role = (user as any).role
      }
      return token
    },
    async session({ session, token }: { session: any, token: any }): Promise<any> {
      if (token) {
        (session.user as any).role = token.role
      }
      return session
    }
  }
}