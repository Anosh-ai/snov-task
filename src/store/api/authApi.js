import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Demo API base URL - replace with your actual API
const API_BASE_URL = "https://jsonplaceholder.typicode.com";

const LS_USERS_KEY = "snovhub_demo_users_v1";

function loadUsers() {
  try {
    const raw = localStorage.getItem(LS_USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore
  }
}

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Auth"],
  endpoints: (builder) => ({
    login: builder.mutation({
      query: () => ({
        url: "/users/1", // Demo endpoint
        method: "GET",
      }),
      transformResponse: (response, meta, arg) => {
        // Demo transformation - replace with actual login logic
        const { email, password } = arg;
        const normalizedEmail = String(email || "").trim().toLowerCase();
        const normalizedPassword = String(password || "");

        // Allow logins created via the register form (stored locally for demo)
        const users = loadUsers();
        const match = users.find(
          (u) =>
            String(u.email || "").trim().toLowerCase() === normalizedEmail &&
            String(u.password || "") === normalizedPassword
        );
        if (match) {
          return {
            user: {
              id: match.id,
              name: match.name,
              email: match.email,
              role: match.role || "user",
            },
            token: `demo-token-${match.id}`,
          };
        }

        if (email === "admin@demo.com" && password === "admin123") {
          return {
            user: {
              id: 1,
              name: "Admin User",
              email: "admin@demo.com",
              role: "admin",
            },
            token: "demo-admin-token-12345",
          };
        } else if (email === "user@demo.com" && password === "user123") {
          return {
            user: {
              id: 2,
              name: "Regular User",
              email: "user@demo.com",
              role: "user",
            },
            token: "demo-user-token-67890",
          };
        }
        throw new Error("Invalid credentials");
      },
      invalidatesTags: ["Auth"],
    }),
    register: builder.mutation({
      query: (userData) => ({
        url: "/users",
        method: "POST",
        body: userData,
      }),
      transformResponse: (response, meta, arg) => {
        // Demo transformation + persist locally so login works
        const id = Date.now();
        const user = {
          id,
          name: arg.name,
          email: String(arg.email || "").trim(),
          password: String(arg.password || ""),
          role: "user",
        };

        const users = loadUsers();
        const normalizedEmail = user.email.toLowerCase();
        const exists = users.some((u) => String(u.email || "").trim().toLowerCase() === normalizedEmail);
        if (!exists) {
          users.push(user);
          saveUsers(users);
        }

        return {
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
          token: `demo-token-${id}`,
        };
      },
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
