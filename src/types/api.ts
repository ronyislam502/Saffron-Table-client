export type TMeta = {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
};

export type TResponse<T> = {
  success: boolean;
  message: string;
  meta?: TMeta;
  data: T;
};

export type TCategory = {
  _id: string;
  name: string;
  icon?: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TFood = {
  _id: string;
  category: TCategory;
  name: string;
  description: string;
  price: number;
  image: string;
  preparationTime: number;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  // Additional fields for frontend purely
  rating?: number;
  tags?: string[];
  ingredients?: string[];
  nutrition?: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
  allergens?: string[];
  isVegetarian?: boolean;
  isSpicy?: boolean;
};

export type TUser = {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  role: "ADMIN" | "USER";
  status: "ACTIVE" | "BLOCKED";
  address?: {
    street: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  };
  createdAt: string;
  updatedAt: string;
};

export type TLoginRequest = {
  email: string;
  password?: string;
};

export type TRegisterRequest = {
  name: string;
  email: string;
  password?: string;
  phone?: string;
};

export type TAuthResponse = {
  accessToken: string;
  refreshToken?: string;
  user: TUser;
};
