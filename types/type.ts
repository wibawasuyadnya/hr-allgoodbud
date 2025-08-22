export type DataPayload = {
  email?: string;
  password?: string;
  password_confirmation?: string;
};

export type SessionData = {
  user: User | string | null;
  isLoggedIn: boolean;
  timerStartTime: number;
};

export type FetcherGetConfig = [
  string,
  Record<string, string>?,
  Record<string, any>?,
];

export type FetcherPostConfig = {
  url: string;
  headers?: Record<string, string>;
  params?: Record<string, any>;
};

export type RequestOptions = {
  body?: Record<string, unknown> | FormData;
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean | Date>;
};

export type RequestType = {
  endpoint: string;
  method: "POST" | "PATCH" | "GET" | "PUT" | "DELETE";
  options?: RequestOptions;
};

export type User = {
  id?: string;
  email?: string;
  role?: string;
  full_name?: string;
  profile_picture?: string;
  access_token?: string;
};

export type LoginResponse = {
  message?: string;
  data: {
    id?: string;
    role?: string;
    full_name?: string;
    email?: string;
    profile_picture_url: string;
  };
  access_token?: string;
};